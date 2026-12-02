import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Globe, Loader2 } from "lucide-react"
import { toast } from "sonner" // Import toast
import { useLanguages, useChangeLanguage } from "@/hooks/useLanguage"

// Helper for native names
const NATIVE_NAMES: Record<string, string> = {
  en: "English",
  hn: "हिन्दी",
  hi: "हिन्दी",
  ta: "தமிழ்",
  mr: "मराठी",
};

export function LanguageSelector() {
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [open, setOpen] = useState(false)

  // 1. Fetch Languages
  const { data: languages = [], isLoading: isLoadingList } = useLanguages();
  
  // 2. Mutation Hook
  const { mutate: changeLanguage, isPending: isChanging } = useChangeLanguage();

  const handleLanguageSelect = (languageCode: string, languageName: string) => {
    // Optimistic Update: Set the UI immediately
    setSelectedLanguage(languageCode);

    // Call the API
    changeLanguage(languageCode, {
      onSuccess: () => {
        setOpen(false); // Close modal
        toast.success(`Language changed to ${languageName}`, {
            description: "Your preference has been saved."
        });
        
        // Optional: Reload if you need to fetch new translations from the server
        // window.location.reload(); 
      },
      onError: (err) => {
        // Revert selection if it fails (optional safety)
        // setSelectedLanguage("en"); 
        
        toast.error("Update failed", {
            description: "Could not change language. Please try again."
        });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <div className="p-2.5 bg-white rounded-sm border border-[var(--wwf-secondry)] bod-org hover:bg-[var(--wwf-secondry)] hover:text-white transition-all duration-300 cursor-pointer flex items-center justify-center">
          <Globe className="h-4 w-4" />
        </div>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Choose a language</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3 py-4">
          
          {/* Loading State */}
          {isLoadingList && (
            <div className="col-span-2 flex flex-col items-center justify-center py-8 text-gray-500">
              <Loader2 className="h-8 w-8 animate-spin mb-2" />
              <span className="text-sm">Loading languages...</span>
            </div>
          )}

          {/* Language List */}
          {!isLoadingList && languages.map((language) => (
            <Button
              key={language.id}
              variant={selectedLanguage === language.code ? "default" : "outline"}
              className="h-auto p-4 flex flex-col items-start gap-1 relative transition-all"
              disabled={isChanging} 
              onClick={() => handleLanguageSelect(language.code, language.name)}
            >
              <span className="font-medium">{language.name}</span>
              <span className="text-sm text-muted-foreground">
                {NATIVE_NAMES[language.code] || language.name}
              </span>

              {/* Spinner inside the specific button being clicked */}
              {isChanging && selectedLanguage === language.code && (
                <div className="absolute right-2 top-2">
                   <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              )}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}