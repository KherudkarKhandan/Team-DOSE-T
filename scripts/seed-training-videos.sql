-- Seed Training Videos with 8 Categories
-- Categories: Yoga, Cardio, Calisthenics, Plyometrics, Breathing Exercises, Warm-up, Cool-down, Strength

-- Insert Yoga videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Morning Yoga Flow', 'Start your day with a 20-minute gentle yoga flow to build flexibility and calm your mind.', 'Yoga', 20, 'https://example.com/yoga-morning-flow', 'https://example.com/yoga-morning-flow.jpg'),
('Vinyasa Yoga for Athletes', 'Dynamic vinyasa flow designed specifically for endurance athletes to improve flexibility and core strength.', 'Yoga', 35, 'https://example.com/vinyasa-athletes', 'https://example.com/vinyasa-athletes.jpg'),
('Yin Yoga for Recovery', 'Deep stretching yoga session to aid muscle recovery after intense training sessions.', 'Yoga', 40, 'https://example.com/yin-yoga-recovery', 'https://example.com/yin-yoga-recovery.jpg'),
('Yoga for Runners', 'Targeted yoga poses to improve hip flexibility and prevent running injuries.', 'Yoga', 25, 'https://example.com/yoga-runners', 'https://example.com/yoga-runners.jpg'),
('Power Yoga', 'Intense yoga practice to build strength and endurance combined with traditional poses.', 'Yoga', 30, 'https://example.com/power-yoga', 'https://example.com/power-yoga.jpg'),
('Restorative Yoga', 'Calming yoga practice using props to deeply relax muscles and nervous system.', 'Yoga', 45, 'https://example.com/restorative-yoga', 'https://example.com/restorative-yoga.jpg'),
('Yoga for Posture', 'Strengthen postural muscles and correct alignment issues from desk work.', 'Yoga', 20, 'https://example.com/yoga-posture', 'https://example.com/yoga-posture.jpg'),
('Sunset Yoga Stretch', 'Gentle evening yoga session to wind down and prepare for quality sleep.', 'Yoga', 30, 'https://example.com/sunset-yoga', 'https://example.com/sunset-yoga.jpg'),
('Yoga Core Workout', 'Intense core-focused yoga poses to build a stronger midsection.', 'Yoga', 25, 'https://example.com/yoga-core', 'https://example.com/yoga-core.jpg'),
('Yoga for Endurance', 'Build mental and physical endurance through challenging yoga sequences.', 'Yoga', 40, 'https://example.com/yoga-endurance', 'https://example.com/yoga-endurance.jpg'),
('Beginner Yoga', 'Perfect starting point for those new to yoga practice.', 'Yoga', 20, 'https://example.com/beginner-yoga', 'https://example.com/beginner-yoga.jpg'),
('Advanced Yoga Flow', 'Challenge yourself with advanced yoga poses and sequences.', 'Yoga', 45, 'https://example.com/advanced-yoga', 'https://example.com/advanced-yoga.jpg'),
('Yoga for Balance', 'Improve your balance and proprioception through focused yoga practice.', 'Yoga', 22, 'https://example.com/yoga-balance', 'https://example.com/yoga-balance.jpg');

-- Insert Cardio videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('HIIT Sprint Intervals', 'High-intensity interval training with 30-second sprints and recovery periods.', 'Cardio', 20, 'https://example.com/hiit-sprints', 'https://example.com/hiit-sprints.jpg'),
('Steady State Running', 'Long-distance running at comfortable pace to build aerobic base.', 'Cardio', 45, 'https://example.com/steady-running', 'https://example.com/steady-running.jpg'),
('Jump Rope Cardio', 'Intense 15-minute jump rope session for maximum calorie burn.', 'Cardio', 15, 'https://example.com/jump-rope', 'https://example.com/jump-rope.jpg'),
('Rowing Cardio Blast', 'Full-body cardio workout using rowing machine for power and endurance.', 'Cardio', 30, 'https://example.com/rowing-cardio', 'https://example.com/rowing-cardio.jpg'),
('Bike Intervals', 'On-the-bike interval training to improve cycling power and speed.', 'Cardio', 35, 'https://example.com/bike-intervals', 'https://example.com/bike-intervals.jpg'),
('Elliptical Endurance', 'Low-impact cardio session on elliptical for aerobic conditioning.', 'Cardio', 40, 'https://example.com/elliptical', 'https://example.com/elliptical.jpg'),
('Stair Climber Workout', 'Challenging stair climbing workout for leg strength and cardio.', 'Cardio', 25, 'https://example.com/stair-climber', 'https://example.com/stair-climber.jpg'),
('Tempo Run', 'Sustained effort run at threshold pace to improve speed endurance.', 'Cardio', 40, 'https://example.com/tempo-run', 'https://example.com/tempo-run.jpg'),
('Boxing Cardio', 'Intense boxing combinations for cardio and coordination.', 'Cardio', 30, 'https://example.com/boxing-cardio', 'https://example.com/boxing-cardio.jpg'),
('Incline Treadmill', 'High-intensity incline running to build lower body strength and cardio.', 'Cardio', 25, 'https://example.com/incline-treadmill', 'https://example.com/incline-treadmill.jpg'),
('Fartlek Training', 'Playful speed play workout with varied paces for cardio development.', 'Cardio', 35, 'https://example.com/fartlek', 'https://example.com/fartlek.jpg'),
('Dance Cardio', 'Fun and energetic dance-based cardio workout.', 'Cardio', 30, 'https://example.com/dance-cardio', 'https://example.com/dance-cardio.jpg'),
('Swimming Intervals', 'Pool-based interval training for full-body cardio.', 'Cardio', 40, 'https://example.com/swim-intervals', 'https://example.com/swim-intervals.jpg');

-- Insert Calisthenics videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Bodyweight Circuit', 'Complete bodyweight workout using push-ups, pull-ups, squats, and planks.', 'Calisthenics', 25, 'https://example.com/bodyweight-circuit', 'https://example.com/bodyweight-circuit.jpg'),
('Push-up Progression', 'Master different push-up variations from beginner to advanced.', 'Calisthenics', 15, 'https://example.com/pushup-progression', 'https://example.com/pushup-progression.jpg'),
('Pull-up Training', 'Build pull-up strength from assisted to unassisted and beyond.', 'Calisthenics', 20, 'https://example.com/pullup-training', 'https://example.com/pullup-training.jpg'),
('Dip Master Class', 'Learn perfect dip form and progressions for maximum chest and tricep development.', 'Calisthenics', 18, 'https://example.com/dips-master', 'https://example.com/dips-master.jpg'),
('Core Strength Basics', 'Build core strength using bodyweight exercises and planks.', 'Calisthenics', 20, 'https://example.com/core-basics', 'https://example.com/core-basics.jpg'),
('Handstand Workshop', 'Progress towards a perfect handstand with structured training.', 'Calisthenics', 30, 'https://example.com/handstand', 'https://example.com/handstand.jpg'),
('Leg Workout No Equipment', 'Bodyweight leg exercises for strength without weights.', 'Calisthenics', 22, 'https://example.com/legs-no-weights', 'https://example.com/legs-no-weights.jpg'),
('L-sit Training', 'Master the challenging L-sit position for core and shoulder strength.', 'Calisthenics', 20, 'https://example.com/lsit', 'https://example.com/lsit.jpg'),
('Muscle-up Progression', 'Advanced training to achieve muscle-up on bars.', 'Calisthenics', 25, 'https://example.com/muscle-up', 'https://example.com/muscle-up.jpg'),
('Full Body Calisthenics', '45-minute full body workout using only bodyweight.', 'Calisthenics', 45, 'https://example.com/full-body-cals', 'https://example.com/full-body-cals.jpg'),
('Ab Circuit', 'Targeted abdominal exercises for core definition.', 'Calisthenics', 15, 'https://example.com/ab-circuit', 'https://example.com/ab-circuit.jpg'),
('Isometric Hold Training', 'Build strength through static holds and contractions.', 'Calisthenics', 20, 'https://example.com/isometric', 'https://example.com/isometric.jpg'),
('Bodyweight Endurance', 'High-rep bodyweight movements for muscular endurance.', 'Calisthenics', 30, 'https://example.com/bodyweight-endurance', 'https://example.com/bodyweight-endurance.jpg');

-- Insert Plyometrics videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Box Jump Training', 'Explosive box jump progressions to build lower body power.', 'Plyometrics', 20, 'https://example.com/box-jumps', 'https://example.com/box-jumps.jpg'),
('Burpee Blast', 'High-intensity burpee variations for full-body power.', 'Plyometrics', 15, 'https://example.com/burpees', 'https://example.com/burpees.jpg'),
('Lateral Bounds', 'Side-to-side explosive movements to develop lateral power.', 'Plyometrics', 18, 'https://example.com/lateral-bounds', 'https://example.com/lateral-bounds.jpg'),
('Bounding for Speed', 'Develop running speed through bounding and hopping exercises.', 'Plyometrics', 20, 'https://example.com/bounding', 'https://example.com/bounding.jpg'),
('Clapping Push-ups', 'Explosive push-ups with hand clap for upper body power.', 'Plyometrics', 15, 'https://example.com/clapping-pushups', 'https://example.com/clapping-pushups.jpg'),
('Jump Squat Progression', 'Build lower body explosive power through jump squats.', 'Plyometrics', 20, 'https://example.com/jump-squats', 'https://example.com/jump-squats.jpg'),
('Plyometric Core', 'Explosive core movements like medicine ball throws.', 'Plyometrics', 18, 'https://example.com/plyometric-core', 'https://example.com/plyometric-core.jpg'),
('Double Leg Bounds', 'Powerful double-leg hopping for lower body development.', 'Plyometrics', 15, 'https://example.com/double-bounds', 'https://example.com/double-bounds.jpg'),
('Depth Jump Training', 'Reactive jumping off platforms for explosive power.', 'Plyometrics', 20, 'https://example.com/depth-jumps', 'https://example.com/depth-jumps.jpg'),
('Tuck Jumps', 'High-intensity jump variations for lower body power.', 'Plyometrics', 15, 'https://example.com/tuck-jumps', 'https://example.com/tuck-jumps.jpg'),
('Rotational Power', 'Explosive rotational movements for core and hip power.', 'Plyometrics', 18, 'https://example.com/rotation-power', 'https://example.com/rotation-power.jpg'),
('Agility Ladder Sprints', 'Quick footwork through agility ladder with explosive sprints.', 'Plyometrics', 15, 'https://example.com/agility-ladder', 'https://example.com/agility-ladder.jpg'),
('Power Conditioning', 'High-intensity plyometric circuit for power development.', 'Plyometrics', 25, 'https://example.com/power-conditioning', 'https://example.com/power-conditioning.jpg');

-- Insert Breathing Exercises videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Box Breathing Technique', 'Master the 4-4-4-4 box breathing for stress relief and focus.', 'Breathing Exercises', 10, 'https://example.com/box-breathing', 'https://example.com/box-breathing.jpg'),
('4-7-8 Breathing for Sleep', 'Calming breathing technique to prepare for deep sleep.', 'Breathing Exercises', 8, 'https://example.com/478-breathing', 'https://example.com/478-breathing.jpg'),
('Diaphragmatic Breathing', 'Learn proper belly breathing to improve oxygen intake and relaxation.', 'Breathing Exercises', 12, 'https://example.com/diaphragmatic', 'https://example.com/diaphragmatic.jpg'),
('Wim Hof Method', 'Intense breathing technique to increase oxygen and build resilience.', 'Breathing Exercises', 15, 'https://example.com/wim-hof', 'https://example.com/wim-hof.jpg'),
('Alternate Nostril Breathing', 'Balancing breath technique for nervous system regulation.', 'Breathing Exercises', 10, 'https://example.com/alternate-nostril', 'https://example.com/alternate-nostril.jpg'),
('Ujjayi Breath', 'Yogic breathing technique for focus and warm-up.', 'Breathing Exercises', 8, 'https://example.com/ujjayi', 'https://example.com/ujjayi.jpg'),
('Pursed Lip Breathing', 'Breathing exercise to improve lung efficiency and oxygen absorption.', 'Breathing Exercises', 8, 'https://example.com/pursed-lips', 'https://example.com/pursed-lips.jpg'),
('Buteyko Breathing', 'Breathing method to improve carbon dioxide tolerance and performance.', 'Breathing Exercises', 12, 'https://example.com/buteyko', 'https://example.com/buteyko.jpg'),
('Power Breathing for Athletes', 'Sport-specific breathing patterns to enhance performance.', 'Breathing Exercises', 10, 'https://example.com/power-breathing', 'https://example.com/power-breathing.jpg'),
('Breath Hold Training', 'Increase breath-hold capacity for swimming and endurance.', 'Breathing Exercises', 12, 'https://example.com/breath-hold', 'https://example.com/breath-hold.jpg');

-- Insert Warm-up videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Dynamic Warm-up Routine', 'Complete 10-minute dynamic warm-up for any workout.', 'Warm-up', 10, 'https://example.com/dynamic-warmup', 'https://example.com/dynamic-warmup.jpg'),
('Running Warm-up', 'Targeted warm-up routine to prepare for running sessions.', 'Warm-up', 8, 'https://example.com/running-warmup', 'https://example.com/running-warmup.jpg'),
('Pre-Workout Activation', 'Muscle activation exercises to prime your body for intense training.', 'Warm-up', 10, 'https://example.com/pre-workout', 'https://example.com/pre-workout.jpg'),
('Mobility Warm-up', 'Increase range of motion with dynamic mobility exercises.', 'Warm-up', 12, 'https://example.com/mobility-warmup', 'https://example.com/mobility-warmup.jpg'),
('Core Activation', 'Wake up your core with targeted activation exercises.', 'Warm-up', 8, 'https://example.com/core-activation', 'https://example.com/core-activation.jpg'),
('Upper Body Warm-up', 'Prepare shoulders and arms for upper body training.', 'Warm-up', 8, 'https://example.com/upper-warmup', 'https://example.com/upper-warmup.jpg'),
('Lower Body Warm-up', 'Dynamic leg and glute activation for lower body workouts.', 'Warm-up', 10, 'https://example.com/lower-warmup', 'https://example.com/lower-warmup.jpg'),
('Foam Roll Warm-up', 'Use foam rolling for warm-up and muscle preparation.', 'Warm-up', 12, 'https://example.com/foam-warmup', 'https://example.com/foam-warmup.jpg');

-- Insert Cool-down videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Post-Workout Cool Down', 'Gentle cool-down to bring heart rate down after intense training.', 'Cool-down', 10, 'https://example.com/cooldown', 'https://example.com/cooldown.jpg'),
('Running Cool Down', 'Proper cool-down protocol specific to running workouts.', 'Cool-down', 8, 'https://example.com/running-cooldown', 'https://example.com/running-cooldown.jpg'),
('Full Body Stretch', 'Comprehensive stretching routine targeting all major muscles.', 'Cool-down', 15, 'https://example.com/full-stretch', 'https://example.com/full-stretch.jpg'),
('Hip and Leg Stretch', 'Deep stretching for hips, quads, hamstrings, and calves.', 'Cool-down', 12, 'https://example.com/hip-stretch', 'https://example.com/hip-stretch.jpg'),
('Shoulder and Back Stretch', 'Release tension in shoulders and back muscles.', 'Cool-down', 10, 'https://example.com/shoulder-stretch', 'https://example.com/shoulder-stretch.jpg'),
('Foam Roll Recovery', 'Use foam rolling for post-workout recovery and myofascial release.', 'Cool-down', 12, 'https://example.com/foam-recovery', 'https://example.com/foam-recovery.jpg'),
('Breath and Stretch', 'Calm breathing combined with gentle stretching for recovery.', 'Cool-down', 12, 'https://example.com/breath-stretch', 'https://example.com/breath-stretch.jpg'),
('Sleep Preparation Routine', 'Gentle cool-down combined with relaxation for quality sleep.', 'Cool-down', 15, 'https://example.com/sleep-prep', 'https://example.com/sleep-prep.jpg');

-- Insert Strength videos
INSERT INTO training_videos (title, description, category, duration, video_url, thumbnail_url) VALUES
('Dumbbell Upper Body', 'Complete upper body strength workout with dumbbells.', 'Strength', 35, 'https://example.com/dumbbell-upper', 'https://example.com/dumbbell-upper.jpg'),
('Barbell Squat Technique', 'Master proper barbell squat form for leg strength.', 'Strength', 20, 'https://example.com/barbell-squat', 'https://example.com/barbell-squat.jpg'),
('Deadlift Mastery', 'Complete guide to proper deadlift technique and progressions.', 'Strength', 25, 'https://example.com/deadlift', 'https://example.com/deadlift.jpg'),
('Bench Press Guide', 'Perfect your bench press form for maximum strength gains.', 'Strength', 20, 'https://example.com/bench-press', 'https://example.com/bench-press.jpg'),
('Lower Body Strength', 'Full lower body workout for leg and glute development.', 'Strength', 40, 'https://example.com/lower-strength', 'https://example.com/lower-strength.jpg'),
('Back Strengthening', 'Build a strong back with lat and row exercises.', 'Strength', 30, 'https://example.com/back-strength', 'https://example.com/back-strength.jpg'),
('Arm Building Workout', 'Targeted bicep and tricep exercises for arm size and strength.', 'Strength', 25, 'https://example.com/arms', 'https://example.com/arms.jpg'),
('Core Strength Advanced', 'Advanced core exercises for serious ab and stability work.', 'Strength', 25, 'https://example.com/core-advanced', 'https://example.com/core-advanced.jpg'),
('Total Body Strength', 'Full-body compound movement workout for overall strength.', 'Strength', 45, 'https://example.com/total-body-strength', 'https://example.com/total-body-strength.jpg'),
('Olympic Lift Fundamentals', 'Learn the basics of Olympic lifting for explosive strength.', 'Strength', 30, 'https://example.com/olympic-lifts', 'https://example.com/olympic-lifts.jpg'),
('Kettlebell Strength', 'Dynamic full-body strength training with kettlebells.', 'Strength', 30, 'https://example.com/kettlebell', 'https://example.com/kettlebell.jpg'),
('Resistance Band Training', 'Effective strength training using resistance bands.', 'Strength', 20, 'https://example.com/bands', 'https://example.com/bands.jpg'),
('Medicine Ball Power', 'Build strength and power with medicine ball exercises.', 'Strength', 25, 'https://example.com/medicine-ball', 'https://example.com/medicine-ball.jpg');
