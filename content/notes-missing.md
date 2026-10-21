# Course content: gaps and contradictions

Source: crawled page text (Oct 2026). Today is 2026-10-20.

## Site-wide
- Gwen's surname is inconsistent: course credits say **Gwendoline Ferreira**, "Your Teacher" bios say **Gwendoline Borja**. `courses.ts` uses Ferreira. Confirm with the client.
- The nav says "Pranayama & Meditaion" (typo, fixed in data).
- Online prices are given in USD with "$" only. Stored as "USD xxx". Confirm the currency.
- The "Do you have payment plans?" FAQ on every short online course talks about the 100h/200h courses, not the course on the page. It is left out of the data.
- No online course has fixed dates (self-paced). Only the 50h course is in person.

## 200hour-online-yttc
- The "Part 2: 100hour" heading has no content under it. The Yin, Restorative, Philosophy and Anatomy modules appear above "Part 1", so the order of Part 1 and Part 2 is unclear.
- The 6% community line says "your Yoga Teacher Training Course in Lembongan", which reads like copy pasted from the in-person page.
- There is no list of who leads which module beyond "Lisa Nelson & Gwendoline Ferreira".

## 50-hour-vinyasa-sequencing-yoga-teacher-training
- **Date contradiction:** the hero says October 25–31, 2026, but the FAQ says the course runs May 3–9, 2026 (already past). `courses.ts` uses the October dates. The FAQ needs fixing.
- The price (USD 599) covers the course only. There are no prices for the accommodation or meal packages.
- No testimonial is on the page, so there is no quote.
- The schedule (07:00–21:00 daily) is on the page but not in the data shape.

## 30hour-yin-yttc
- "Taosit five elements" is a typo, fixed to "Taoist".
- The page claims it "exceeds all standards set by any 'alliance'". This was not used.

## 30hour-yoga-anatomy-training
- Fine. The price ($297) appears in both the hero and the FAQ.

## prenatal-and-postnatal-yoga-teacher-training
- The FAQ says "No" to certification and does not mention credit toward the 200h (other modules do). This is probably intentional, since prenatal is not a 200h module.
- The hero tagline was condensed (the original runs over 60 characters).

## ashtanga-yoga-teacher-training
- The page has no structured curriculum list, so "learn" has only 2 groups (3 items each), taken from the intro text.
- One testimonial mentions practising "5 days/week", which suggests a schedule the page does not describe.

## 20-hour-restorative-yoga
- The page has leftover `&nbsp;` / `&amp;` entities in the source text.

## 20hour-yoga-philosophy-training
- No testimonial is on the page, so there is no quote.
- The "Refund Policy" heading has no body text on this page.

## pranayama-meditation-course
- It is called "2 weeks Yoga Alliance accredited course" and also a 20-hour course. Both are kept: hours = 20, with a 2-week schedule.
- It mentions an "upcoming" level 2 course, which may be outdated.
- The FAQ gives no number of CE hours (the course credit text says 20h).

## the-science-of-sequencing
- The price is shown as "$227$" (typo).
- No testimonial is on the page, so there is no quote.
- The teacher is named only in the credit line (Lisa Nelson).

## handstand-course
- **The teacher is not named on the page.** The bio is first-person only (Lisa's photo `lisa-bio.jpg` appears). `lead` was left empty. Confirm with the client.
- The hours (5) come only from the nav menu ("5-hour Handstand Course"). The page body does not say this.
- There is no Yoga Alliance / CE mention, no FAQ and no testimonial.

## nauli-course
- The hours (5) come only from the nav ("5-hour Nauli Kriya Course"). The page says "5Day course".
- There is no Yoga Alliance / CE mention, no FAQ and no testimonial.
- The bio says Gwen started yoga "20 years ago", while other bios say "more than a decade". This is minor.

- Surf photos for /surfyoga-retreats: there is no surfing photo in the library (no board, wave or lesson). The page currently uses sea, boat and beach photos. Please send 3–5 real surf shots (ideally one wide landscape ≥1600px for the hero, plus a lesson or board-on-the-beach photo).
- Review sources: the reviews page now shows each graduate's programme, but not where the review was posted (Google, BookYogaRetreats, Tripadvisor…). Please confirm the source of each review, or a link to the profile, so we can label them.
