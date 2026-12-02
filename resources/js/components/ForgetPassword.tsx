import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Mail, Phone, MessageSquare, Smartphone, Eye, EyeOff } from "lucide-react"

type Step = "contact" | "verification" | "otp-method" | "otp-input" | "new-password"

interface ForgetPasswordDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ForgetPasswordDialog({ open, onOpenChange }: ForgetPasswordDialogProps) {
  const [step, setStep] = useState<Step>("contact")
  const [contactType, setContactType] = useState<"email" | "phone">("email")
  const [contactValue, setContactValue] = useState("")
  const [otpMethod, setOtpMethod] = useState<"sms" | "whatsapp">("sms")
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [validationError, setValidationError] = useState("")

  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (!open) {
      setStep("contact")
      setContactType("email")
      setContactValue("")
      setOtpMethod("sms")
      setOtp(["", "", "", "", "", ""])
      setNewPassword("")
      setConfirmPassword("")
      setShowPassword(false)
      setShowConfirmPassword(false)
      setValidationError("")
    }
  }, [open])

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    return phoneRegex.test(phone.replace(/\s/g, ""))
  }

  const handleContactSubmit = () => {
    if (!contactValue.trim()) {
      setValidationError("Please enter your " + (contactType === "email" ? "email address" : "phone number"))
      return
    }

    if (contactType === "email" && !validateEmail(contactValue)) {
      setValidationError("Please enter a valid email address")
      return
    }

    if (contactType === "phone" && !validatePhone(contactValue)) {
      setValidationError("Please enter a valid phone number")
      return
    }

    setValidationError("")

    if (contactType === "email") {
      setStep("verification")
      setTimeout(() => {
        setStep("otp-input")
      }, 2000)
    } else {
      setStep("otp-method")
    }
  }

  const handleOtpMethodSubmit = () => {
    setStep("verification")
    setTimeout(() => {
      setStep("otp-input")
    }, 2000)
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  const handleOtpSubmit = () => {
    if (otp.every((digit) => digit !== "")) {
      setStep("new-password")
    }
  }

  const handlePasswordSubmit = () => {
    if (newPassword && confirmPassword && newPassword === confirmPassword) {
      console.log("Password reset successful")
      onOpenChange(false)
    }
  }

  const renderStep = () => {
    switch (step) {
      case "contact":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Reset Your Password</h2>
              <p className="text-sm text-muted-foreground">
                Enter your email or phone number to receive a verification code
              </p>
            </div>

            <RadioGroup
              value={contactType}
              onValueChange={(value) => {
                setContactType(value as "email" | "phone")
                setContactValue("")
                setValidationError("")
              }}
              className="flex justify-center space-x-6"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="email" id="email" />
                <Label htmlFor="email" className="flex items-center space-x-2 cursor-pointer">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="phone" id="phone" />
                <Label htmlFor="phone" className="flex items-center space-x-2 cursor-pointer">
                  <Phone className="w-4 h-4" />
                  <span>Phone</span>
                </Label>
              </div>
            </RadioGroup>

            <div className="space-y-2">
              <Label htmlFor="contact">{contactType === "email" ? "Email Address" : "Phone Number"}</Label>
              <Input
                id="contact"
                type={contactType === "email" ? "email" : "tel"}
                placeholder={contactType === "email" ? "Enter your email" : "Enter your phone number"}
                value={contactValue}
                onChange={(e) => {
                  setContactValue(e.target.value)
                  setValidationError("")
                }}
              />
              {validationError && <p className="text-sm text-destructive">{validationError}</p>}
            </div>

            <Button onClick={handleContactSubmit} className="w-full" disabled={!contactValue.trim()}>
              Continue
            </Button>
          </div>
        )

      case "otp-method":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Choose Delivery Method</h2>
              <p className="text-sm text-muted-foreground">How would you like to receive your verification code?</p>
            </div>

            <RadioGroup
              value={otpMethod}
              onValueChange={(value) => setOtpMethod(value as "sms" | "whatsapp")}
              className="space-y-4"
            >
              <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-accent">
                <RadioGroupItem value="sms" id="sms" />
                <Label htmlFor="sms" className="flex items-center space-x-3 cursor-pointer flex-1">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-medium">SMS</div>
                    <div className="text-sm text-muted-foreground">Receive code via text message</div>
                  </div>
                </Label>
              </div>

              <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-accent">
                <RadioGroupItem value="whatsapp" id="whatsapp" />
                <Label htmlFor="whatsapp" className="flex items-center space-x-3 cursor-pointer flex-1">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-sm text-muted-foreground">Receive code via WhatsApp</div>
                  </div>
                </Label>
              </div>
            </RadioGroup>

            <Button onClick={handleOtpMethodSubmit} className="w-full">
              Send Code
            </Button>
          </div>
        )

      case "verification":
        return (
          <div className="text-center space-y-4 py-8">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              {contactType === "email" ? (
                <Mail className="w-8 h-8 text-primary" />
              ) : (
                <Phone className="w-8 h-8 text-primary" />
              )}
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-semibold">{contactType === "email" ? "Email Sent" : "OTP Sent"}</h2>
              <p className="text-sm text-muted-foreground">
                {contactType === "email"
                  ? "We've sent a verification code to your email"
                  : `OTP has been sent to your phone via ${otpMethod === "sms" ? "SMS" : "WhatsApp"}`}
              </p>
              <p className="text-sm font-medium">{contactValue}</p>
            </div>
          </div>
        )

      case "otp-input":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Enter Verification Code</h2>
              <p className="text-sm text-muted-foreground">
                {contactType === "email"
                  ? "Enter the 6-digit code sent to your email"
                  : `Enter the 6-digit code sent via ${otpMethod === "sms" ? "SMS" : "WhatsApp"}`}
              </p>
            </div>

            <div className="flex justify-center space-x-2">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  ref={(el : any) => (otpRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="w-12 h-12 text-center text-lg font-semibold"
                />
              ))}
            </div>

            <div className="space-y-3">
              <Button onClick={handleOtpSubmit} className="w-full" disabled={!otp.every((digit) => digit !== "")}>
                Verify Code
              </Button>

              <div className="text-center">
                <Button variant="ghost" size="sm" className="text-sm">
                  Didn't receive code? Resend
                </Button>
              </div>
            </div>
          </div>
        )

      case "new-password":
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-semibold">Create New Password</h2>
              <p className="text-sm text-muted-foreground">Enter your new password below</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {confirmPassword && newPassword !== confirmPassword && (
                <p className="text-sm text-destructive">Passwords do not match</p>
              )}
            </div>

            <Button
              onClick={handlePasswordSubmit}
              className="w-full"
              disabled={!newPassword || !confirmPassword || newPassword !== confirmPassword}
            >
              Reset Password
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="sr-only">Forget Password</DialogTitle>
        </DialogHeader>
        {renderStep()}
      </DialogContent>
    </Dialog>
  )
}
