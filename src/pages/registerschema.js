
import { z } from 'zod'

export const registerschema = z.object({
    name: z.string().trim().min(3, "Enter minimum 3 letters"),
    email: z.string().email("Enter valid email"),
    password: z.string().min(8, "Minimum 8 characters")
})
