export interface Testimonial {
  id: number;
  test_title: string;
  designation: string;
  test_longdesc: string;
  test_thumb: string | null;
  test_position: number;
  ln: string;
  status: string;
}

export interface TestimonialResponse {
  status: number;
  error: string | null;
  message: string;
  TestimonialData: Testimonial[];
}
