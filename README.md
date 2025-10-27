# Life Coaching Portfolio Website

A modern, professional life coaching portfolio website built with Next.js 16, React, and Tailwind CSS.

## Features

✨ **Modern Design**
- Clean, professional aesthetic with warm amber color scheme
- Fully responsive design that looks great on all devices
- Smooth scrolling and elegant animations
- Custom blob animations and transitions

🎥 **Video Introduction**
- Embedded video player in hero section for coach introduction
- YouTube integration (replace with your video URL)

👥 **Client Testimonials**
- Showcase client success stories with ratings
- Profile photos and detailed feedback
- Statistics section highlighting your achievements

💼 **Services Showcase**
- Six comprehensive service offerings:
  - One-on-One Coaching
  - Group Workshops
  - Corporate Speaking
  - Career Coaching
  - Relationship Coaching
  - Accountability Programs

📞 **Contact Section**
- Professional contact form with validation
- Embedded Google Maps showing office location
- Contact details with icons
- Social media links (LinkedIn, Instagram, Facebook, YouTube, Twitter)

🌐 **Fixed Social Links**
- Social media icons available in header and footer
- Easy access for visitors to connect on various platforms

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization Guide

### 1. Update Social Media Links

Edit `app/components/SocialLinks.tsx`:

```typescript
const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/YOUR_PROFILE', // Update this
    icon: // ...
  },
  // ... update all links
];
```

### 2. Replace Video

Edit `app/components/HeroSection.tsx`:

```typescript
<iframe
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1"
  // ...
/>
```

### 3. Update Google Maps Location

Edit `app/components/ContactSection.tsx`:

```typescript
<iframe
  src="YOUR_GOOGLE_MAPS_EMBED_URL"
  // Get your embed URL from Google Maps
/>
```

### 4. Customize Contact Information

Update the following in `app/components/ContactSection.tsx` and `app/components/Footer.tsx`:

- Email: `coach@example.com`
- Phone: `+1 (555) 123-4567`
- Address: Update the office location details
- Office hours

### 5. Update Brand Name and Logo

Edit `app/components/Header.tsx`:

```typescript
<Link href="/" className="text-2xl font-bold text-amber-700">
  Your Brand Name
</Link>
```

### 6. Customize Testimonials

Edit `app/components/TestimonialsSection.tsx` to add real client testimonials:

```typescript
const testimonials = [
  {
    name: 'Client Name',
    role: 'Their Role/Title',
    image: '👤', // Replace with actual image URLs
    quote: 'Their testimonial...',
    rating: 5
  },
  // ...
];
```

### 7. Update Services

Edit `app/components/ServicesSection.tsx` to customize your service offerings, features, and pricing.

### 8. Change Color Scheme

The website uses an amber/orange color scheme. To change colors, search and replace throughout the components:

- `amber-700` → your primary color
- `amber-50` → your light background color
- `orange-700` → your secondary color

### 9. Update Metadata for SEO

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Name - Life Coach",
  description: "Your custom description",
  keywords: "your, keywords, here",
  // ...
};
```

### 10. Replace Stats

Update statistics in `HeroSection.tsx` and `TestimonialsSection.tsx`:

- Number of clients coached
- Years of experience
- Success rate
- Sessions delivered

## Adding Real Images

To add real photos:

1. Place images in the `public` folder (e.g., `public/images/`)
2. Update components to use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/images/your-photo.jpg"
  alt="Description"
  width={500}
  height={500}
  className="rounded-2xl"
/>
```

## Form Integration

The contact form currently logs to console. To make it functional:

### Option 1: Email Service (Recommended)

Use services like:
- **EmailJS** - Free tier available
- **SendGrid** - Professional email API
- **Resend** - Modern email API

### Option 2: Form Services

- **Formspree**
- **Google Forms**
- **Netlify Forms** (if deploying to Netlify)

Example with Formspree:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
  });
  
  if (response.ok) {
    setSubmitStatus('success');
  }
};
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `.next` folder to Netlify

## Performance Tips

- Optimize images before uploading (use WebP format)
- Replace emoji placeholders with real profile photos
- Add your actual YouTube video
- Test on mobile devices
- Use Lighthouse to check performance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Folder Structure

```
app/
├── components/
│   ├── Header.tsx          # Navigation and branding
│   ├── Footer.tsx          # Footer with links
│   ├── SocialLinks.tsx     # Social media icons
│   ├── HeroSection.tsx     # Hero with video
│   ├── AboutSection.tsx    # About/story section
│   ├── ServicesSection.tsx # Services offered
│   ├── TestimonialsSection.tsx # Client reviews
│   └── ContactSection.tsx  # Contact form & map
├── globals.css            # Global styles
├── layout.tsx            # Root layout
└── page.tsx             # Home page
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## License

This project is for personal/commercial use.

---

**Ready to launch your coaching business online!** 🚀

