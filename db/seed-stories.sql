-- Seed data for blowing_it_stories table
-- Run this in phpMyAdmin or via MySQL command line

INSERT INTO blowing_it_stories (title, category, failure, lesson_learned, anonymous, username) VALUES
('Investment Panic', 'Financial', 'I panicked during a market dip and sold my index funds at a loss.', 'Staying invested during downturns and focusing on long-term goals reduces emotional reaction risk.', 0, 'alex'),
('Missed College Deadline', 'School', 'I missed the scholarship application deadline because I relied only on email reminders.', 'Use a trusted planning system and set multiple reminders; treat deadlines as immovable commitments.', 1, NULL),
('Startup Overcommit', 'Business', 'I took too many client promises in month one and missed important deliverables.', 'Scope realistically, communicate constraints early, and underpromise before overdelivering.', 0, 'maria'),
('Relationship Ghosting', 'Relationships', 'I ghosted someone when things got uncomfortable, causing more hurt and uncertainty.', 'Clear, honest communication is a sign of maturity and preserves dignity for both people.', 1, NULL),
('Public Speech Freeze', 'Public Events', 'During a conference Q&A, I froze and lost my train of thought.', 'Practice your message, use a small prompt list, and accept imperfection in live moments.', 0, 'jordan'),
('Family Budget Fight', 'Family', 'I tried to fix household spending by lecturing rather than collaborating.', 'Frame financial decisions as shared goals and ask for input instead of issuing orders.', 1, NULL),
('Dating Profile Dishonesty', 'Dating', 'I exaggerated my social life, then felt guilty when meeting someone in person.', 'Authenticity builds trust: present your real self to attract healthier matches.', 0, 'sam'),
('Work Email Tone', 'Work', 'I sent an annoyed email and it damaged a key cross-team relationship.', 'Pause before sending, read aloud, and choose constructive language in stressful communication.', 0, 'lara'),
('Sexual Consent Mishap', 'Sexual', 'I assumed consent instead of checking in and made my partner uncomfortable.', 'Always confirm consent and respect boundaries; it strengthens trust and safety.', 1, NULL),
('Friend Burnout', 'Friends', 'I kept saying yes to last-minute plans and neglected my own wellbeing.', 'Learn to say no kindly and protect your energy so relationships stay sustainable.', 0, 'nina'),
('Credit Card Overload', 'Financial', 'I used multiple cards for convenience and lost track of monthly payments.', 'Consolidate payments, automate bills, and review statements weekly to stay in control.', 0, 'tom'),
('Late Final Project', 'School', 'I underestimated research time and submitted a rushed project with low effort.', 'Break large assignments into weekly tasks and get feedback early.', 0, 'paige'),
('Marketing Launch Flop', 'Business', 'We launched without validating our message and had very low engagement.', 'Test your core message with real users before spending your full budget.', 1, NULL),
('Hard Breakup Reply', 'Relationships', 'I replied angrily to a breakup text and almost made a bad choice.', 'Give yourself space before responding; clarity grows from calm reflection.', 0, 'ana'),
('Public Protest Mistake', 'Public Events', 'I posted an unverified rumor during a public event and hurt my credibility.', 'Confirm facts before sharing and focus on amplified voices over rumors.', 1, NULL),
('Family Promise Missed', 'Family', 'I promised to help my sibling move but backed out at the last minute.', 'Honor your commitments or communicate changes early with a concrete alternative.', 0, 'omar'),
('Dating Red Flag', 'Dating', 'I ignored repeated cancelations and kept investing emotionally.', 'Notice patterns early and treat consistent actions as true signals.', 0, 'mia'),
('Work Presentation Cramp', 'Work', 'I didn''t rehearse the final slides and relied on notes I couldn''t find.', 'Rehearse the full flow, and keep key points in your own words rather than reading.', 1, NULL),
('Peer Pressure in Friends', 'Friends', 'I joined an expensive activity to fit in and later regretted the debt.', 'Respect your boundaries and speak up when choices don''t align with your values.', 0, 'leo'),
('Implicit Bias Slip', 'Public Events', 'I made a quick judgement about someone at an event and later learned I was wrong.', 'Use curiosity, not assumptions; ask questions before forming conclusions.', 0, 'nora');
