-- FemmeWorld seed data
-- Run AFTER schema.sql: psql -U postgres -d femmeworld -f database/seed.sql
-- Safe to run repeatedly: the truncate below clears the tables and resets
-- the SERIAL counters, so re-running produces the same rows with the same ids.

TRUNCATE comments, posts, categories RESTART IDENTITY CASCADE;

-- 6 categories. Inserted first because posts reference their ids.
INSERT INTO categories (name, description) VALUES
    ('Dating',          'Relationships, dating apps, and everything in between'),
    ('Careers',         'Job hunting, promotions, workplace advice'),
    ('Finances',        'Budgeting, saving, investing, and money questions'),
    ('Personal Growth', 'Habits, confidence, and self-improvement'),
    ('Health',          'Physical and mental wellbeing'),
    ('Friendship',      'Making and keeping friends as an adult');

-- 14 posts, at least two per category. category_id refers to the insert
-- order above: 1 Dating, 2 Careers, 3 Finances, 4 Personal Growth,
-- 5 Health, 6 Friendship.
INSERT INTO posts (title, content, author_name, category_id) VALUES
    ('How do you split bills on a first date?', 'I never know whether to offer...', 'Maya', 1),
    ('Asked for a raise and got it', 'Sharing what worked for me...', 'Priya', 2),
    ('Where do I start with investing?', 'Index funds keep coming up...', 'Jordan', 3),
    ('I stopped apologising so much', 'Six months in and here is what changed...', 'Amara', 4),
    ('Sleep is my whole personality now', 'What finally worked for me...', 'Nia', 5),
    ('How do you make friends at 30?', 'Moved cities last year...', 'Sofia', 6),
    ('Red flags I ignored', 'Writing this so someone else does not...', 'Maya', 1),
    ('Negotiating a remote offer', 'They lowballed the first number...', 'Priya', 2),
    ('Emergency fund: how much is enough?', 'Three months or six?', 'Jordan', 3),
    ('Journaling that actually stuck', 'Every app failed me until...', 'Amara', 4),
    ('Finding a therapist on a budget', 'Sliding scale is not as scary as it sounds...', 'Nia', 5),
    ('Texting back: is there a rule?', 'My friend says I am too available...', 'Sofia', 6),
    ('Long distance, what worked', 'Two years and counting...', 'Maya', 1),
    ('Switching careers at 35', 'Terrified but doing it anyway...', 'Priya', 2);

-- 22 comments, each attached to a real post id from 1 to 14.
INSERT INTO comments (post_id, author_name, content) VALUES
    (1, 'Priya', 'Whoever asked, pays. Otherwise split it.'),
    (1, 'Nia', 'I always offer, and I mean it about half the time.'),
    (2, 'Amara', 'What did you say when they pushed back?'),
    (2, 'Maya', 'Saving this. Congratulations!'),
    (3, 'Sofia', 'Start with your employer match, its free money.'),
    (4, 'Nia', 'This is the reminder I needed today.'),
    (5, 'Jordan', 'Which of these actually helped most?'),
    (6, 'Amara', 'Hobbies with a regular schedule worked for me.'),
    (7, 'Sofia', 'The second one hit close to home.'),
    (8, 'Maya', 'Never accept the first number, ever.'),
    (9, 'Priya', 'Six months if you can, three minimum.'),
    (10, 'Nia', 'Paper beat every app for me too.'),
    (11, 'Jordan', 'Open Path is worth a look.'),
    (12, 'Amara', 'Reply when you want to, not on a timer.'),
    (13, 'Sofia', 'How often do you two visit each other?'),
    (14, 'Maya', 'This is inspiring, keep us posted.'),
    (1, 'Amara', 'I split it and never thought twice about it.'),
    (3, 'Nia', 'Also check the fees before you commit.'),
    (6, 'Priya', 'Join something with the same people weekly.'),
    (9, 'Sofia', 'I keep mine in a separate account so I forget it exists.'),
    (12, 'Jordan', 'There is no rule, only vibes.'),
    (14, 'Amara', 'Following this thread closely.');
