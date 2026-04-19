// Import the clerkMiddleware from the Clerk Next.js SDK
import { clerkMiddleware } from "@clerk/nextjs/server";

// Define the middleware using the default export
export default clerkMiddleware();

// Configure the matcher for the middleware
export const config = {
  matcher: [
    // Exclude all static files and Next.js internals by avoiding common file extensions and _next directory
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Explicitly include API routes and tRPC routes
    "/(api|trpc)(.*)",
  ],
};
