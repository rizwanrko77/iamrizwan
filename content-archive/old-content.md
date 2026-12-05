# Content archive (pre-redesign, December 2026)

This is the text kept from the old site before everything was cleared. The old code is still in git history: `git show c117ed3:<path>`.

---

## Home (`/`)

**Eyebrow:** Rizwan - Dehradun, India

**Headline:** I like being near people building something real.

**Body:**
If you're building alone or with a small team, it's easy to get blind to your own product. I help founders enhance their product and user experience: spotting where flows break, catching friction before users churn, and pruning the noise. I care about deep focus, speed of execution, and solving problems that are actually worth solving.

**Primary button:** Schedule a meeting → (https://cal.com/meet-rizwan)

**Secondary links:**
- Read my story → /bio
- My time-as-a-service → /services
- See what I've built → /company
- Resources and playbooks → /resources
- Start a conversation → /contact

**Site meta:**
- Title: Rizwan - Product & UX Enhancement
- Description: I like being near people building something real. Product, building, validation, and go-to-market, one thing at a time.

---

## Bio (`/bio`)

**Meta description:** I've built companies alone, placed 2,500+ people, scaled a startup to 32 and shut it down myself. Now building Tharom AI, solo. This is the whole story.

**Portrait:** `content-archive/Rizwan-image.png` (alt: "Mohd Rizwan - portrait")

**Kicker:** - I'm

**Tagline:** Father, cognizant, wonderer, & a founder.
(The accented letters spell **R-I-Z-W-A-N**: Fathe**r**, cogn**iz**ant, **w**onderer, **a**, fou**n**der.)

*...and this is my story.*

### Who I am
My name is Mohd Rizwan.

My father passed away when I was two and a half. My mother and my elder brother raised me. My mother passed away on January 1st, 2019. I had a loving mother, and I have a caring brother.

I studied BSc Computer Science and left before finishing. The teaching wasn't real: cheating was quietly allowed, and I wasn't learning anything I could actually use. I got up from my seat one day and didn't go back.

### The Networker
I started The Networker in early 2018, before COVID, as a sole proprietor. It was a recruitment business, and it was just me: working from my room, on my phone, reaching out to companies, and placing candidates. It survived COVID, and after that, it actually took off. At my best I was making around 2.5 lakhs a month, alone, no team, no office. Clients stayed because I delivered faster and more directly than the vendors they were used to.

I placed over 2,500 candidates through The Networker. That number is conservative, not rounded up.

### RKO Services Private Limited
In 2023, off the back of The Networker, I took a leap of faith and registered [RKO Services Private Limited](https://rkospl.com), moved my contracts into a proper company, and set it up as the foundation for all my upcoming projects.

### Humgrow
I wanted to build something bigger: Humgrow, a super app for jobs and earnings. The idea was to let India's top companies post jobs, use it as an ATS and HRM, and let candidates apply for jobs or freelance work, all in one place, building an ecosystem that helps companies and candidates find each other at absolutely no cost.

I built the job portal, the ATS, the HRM, and the freelance marketplace at the same time, instead of one at a time. I hired a team before the product was ready, and signed clients before the team could deliver. We signed 20+ contracts with leading banks and NBFCs in a span of about 1 year: the terms were simple, we deliver and they pay, and we didn't deliver enough. I also rented an office before I needed one, and spent close to a third of everything I had on rent.

At our peak we had 32 people, half interns and half full-time, mostly in recruitment and management. I gave people full freedom and no goals, expecting them to treat it like their own company. Most of them were confused about their role. I was not managing the team or business as a good leader should, I didn't train people, plan the finances, or execute well enough. I hired too fast and too many, and kept ignoring the warning signs which I shouldn't have.

By July 2025, I had no money left, not even enough to renew the domain. I told the team exactly what was happening and let them go. Then I shut Humgrow down myself.

I kept RKOSPL alive, with [Naman Malpani](https://malpaniassociates.com) helping me hold it together. My first company wasn't going to end as a complete failure.

### Xapproach
The idea of [Xapproach](https://xapproach.com) is to solve for online education, specifically for the Indian market. The primary goal was to introduce a unique billing system where an educator charges for their video lessons per minute. For example, an educator creates a paid lesson and rates it at ₹1 per minute. If a learner watches it for 15 minutes, they only pay for that duration. If they watch the full lesson, they pay for the full duration. If they stop watching, they stop paying.

The MVP is already built but not publicly available. The project is currently paused due to legal and financial compliance requirements, and I'm actively looking for someone who can help navigate these compliance challenges.

If you think you can help with legal or financial compliance, I'd love to talk: reach out here (/contact).

### Tharom
As of now I'm building [Tharom](https://tharom.com), an AI infrastructure for organizations with knowledge bases of their own. The idea is to build an AI-native ecosystem that keeps expert humans in the loop to enable "knowledge owners" to empower their users to learn from their knowledge with the capabilities of AI in a controlled and monitored way.

Tharom is now live for early access: [register here →](https://tharom.com)

### About me in a nutshell
Everything above is the reason I can be useful to a founder today. I've built something from nothing, made almost every silly mistake there is to make in a startup, and shut it down myself which was heartbreaking, and then got up and started again to build something meaningful.

> "I know what a small mistake looks like before it becomes the one that ends the company; I've lived on both sides of that line and learned lessons the hard way."

*Thank you for reading my journey. If any of this resonates, let's talk →* (/contact)

---

## Contact (`/contact`)

**Meta description:** Get in touch with Rizwan. Send a message, connect on LinkedIn, or book a meeting.

**Kicker:** - Contact
**Title:** Let's talk.
**Subtitle:** The best way in is a message.

If you're working on something ambitious and think we could collaborate or share insights, my inbox is open.

**Channels:**
- LinkedIn: Connect on LinkedIn → https://linkedin.com/in/rizwan-rko
- Email: Write an email → mailto:hello@iamrizwan.com?subject=Reaching%20out%20via%20iamrizwan.com&body=Hi%20Rizwan%2C%0A%0A
- Meeting: Book a meeting → https://cal.com/meet-rizwan

### Send a message
Drop me a note and I'll get back to you.

Form fields (all required, with an email format check): **Name** ("Your name"), **Email** ("you@example.com"), **Subject** ("What's this about?"), **Message** ("Your message...").

How it worked: it POSTed JSON `{name, email, subject, message}` with `mode: 'no-cors'` to `NEXT_PUBLIC_CONTACT_FORM_URL`, a Google Apps Script web app. The script adds a row to a Google Sheet and emails a confirmation to the sender, with hello@iamrizwan.com on CC.

**Success message:** **Message sent.** Thank you, I'll get back to you soon.
I just sent an automated confirmation to your email. If you don't see it, **please check your spam folder** and mark it as "Not spam" to ensure my reply reaches your inbox.
Button: Send another message

**Errors:** "All fields are required." / "Please enter a valid email address." / "Form is not configured yet. Please try again later." / "Something went wrong. Please try again, or reach out on LinkedIn."

**Closing note:** I read everything myself. If you're building, I'll write back.

---

## Other facts worth keeping
- Full name: Mohd Rizwan. Based in Dehradun, India.
- Company: RKO Services Private Limited (https://rkospl.com). Product: Tharom AI (https://tharom.com).
- LinkedIn: https://linkedin.com/in/rizwan-rko · GitHub: https://github.com/rizwanrko77
- Email: hello@iamrizwan.com · Booking: https://cal.com/meet-rizwan
- Env vars in use: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_CONTACT_FORM_URL`, `NEXT_PUBLIC_FEEDBACK_FORM_URL`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
