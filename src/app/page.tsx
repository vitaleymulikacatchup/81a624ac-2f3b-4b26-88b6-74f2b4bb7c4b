"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ChefHat, Coffee, MapPin, Star } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Café Delight"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Fresh Food, Warm Atmosphere"
          description="Experience delicious home-style meals and premium coffee in our cozy cafeteria setting"
          tag="Welcome"
          tagIcon={Coffee}
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Visit Us", href: "contact" }
          ]}
          imageSrc="https://images.pexels.com/photos/4829061/pexels-photo-4829061.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Warm and inviting cafeteria interior"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We create exceptional dining experiences with fresh ingredients, warm hospitality, and a cozy atmosphere that makes every meal special"
          buttons={[
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardTwo
          title="Featured Menu Items"
          description="Discover our most popular dishes and beverages, crafted with care using the finest ingredients"
          tag="Menu Highlights"
          tagIcon={ChefHat}
          products={[
            {
              id: "1",
              brand: "Café Delight",
              name: "Artisan Coffee Blend",
              price: "$4.50",
              rating: 5,
              reviewCount: "342",
              imageSrc: "https://images.pexels.com/photos/12123464/pexels-photo-12123464.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Premium coffee blend"
            },
            {
              id: "2",
              brand: "Café Delight",
              name: "Gourmet Sandwich",
              price: "$8.95",
              rating: 5,
              reviewCount: "198",
              imageSrc: "https://images.pexels.com/photos/34495427/pexels-photo-34495427.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Fresh gourmet sandwich"
            },
            {
              id: "3",
              brand: "Café Delight",
              name: "Homemade Pasta",
              price: "$12.50",
              rating: 5,
              reviewCount: "267",
              imageSrc: "https://images.pexels.com/photos/29251136/pexels-photo-29251136.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Delicious pasta dish"
            }
          ]}
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Real feedback from our valued customers who love dining with us"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Regular Customer",
              testimonial: "The coffee here is absolutely amazing and the atmosphere is so welcoming. It's become my favorite spot for morning meetings.",
              imageSrc: "https://images.pexels.com/photos/3796810/pexels-photo-3796810.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Business Professional",
              testimonial: "Great food quality and reasonable prices. The staff is always friendly and the service is quick even during busy lunch hours.",
              imageSrc: "https://images.pexels.com/photos/7869748/pexels-photo-7869748.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "University Student",
              testimonial: "Perfect study spot with excellent WiFi and comfortable seating. The pastries are fresh and the coffee keeps me going through long study sessions.",
              imageSrc: "https://images.pexels.com/photos/5711921/pexels-photo-5711921.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Food Enthusiast",
              testimonial: "The homemade pasta is incredible! You can really taste the difference when food is made with care and quality ingredients.",
              imageSrc: "https://images.pexels.com/photos/936000/pexels-photo-936000.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Kim"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Visit Us"
          tagIcon={MapPin}
          title="Come Experience Our Cafeteria"
          description="Join us for a delightful dining experience. Subscribe to our newsletter for special offers and new menu updates."
          inputPlaceholder="Your email address"
          buttonText="Stay Updated"
          termsText="We respect your privacy and will only send you relevant updates about our menu and special offers."
          imageSrc="https://images.pexels.com/photos/4829061/pexels-photo-4829061.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Cafeteria interior"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Menu",
              items: [
                { label: "Breakfast", href: "breakfast" },
                { label: "Lunch", href: "lunch" },
                { label: "Coffee & Tea", href: "beverages" },
                { label: "Desserts", href: "desserts" }
              ]
            },
            {
              title: "About",
              items: [
                { label: "Our Story", href: "about" },
                { label: "Ingredients", href: "ingredients" },
                { label: "Nutrition", href: "nutrition" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "Location", href: "contact" },
                { label: "Hours", href: "hours" },
                { label: "Catering", href: "catering" }
              ]
            }
          ]}
          copyrightText="© 2025 Café Delight. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}