import { object, string } from "yup";

export default object({
    email: string().trim().email("Enter a valid email address").required("Email is required"),
    password: string().required("Password is required")
})

export const otpSchema = object({
    otp: string().matches(/^\d{4,6}$/, "Enter the code from the email").required("Enter the code from the email"),
    email: string().email()
})
