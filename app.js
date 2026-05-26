/* ===================================================
   FitTrack Pro — JavaScript Application
   =================================================== */

'use strict';

// ===================== EXERCISE DATABASE =====================
const EXERCISE_DB = [
  // CHEST
  { id:'e1', name:'Bench Press', bodyPart:'Chest', type:'Strength', icon:'🏋️', difficulty:'medium',
    met:6.0, calories_per_set:15,
    muscles:['Pectoralis Major','Anterior Deltoid','Triceps'],
    description:'The king of chest exercises. Lie on a bench and press a barbell upward from chest height. Primary compound movement for upper body pushing strength.',
    tips:'Keep shoulder blades retracted and depressed. Arch your back slightly. Touch bar to chest then drive through.',
    youtubeId:'rT7DgCr-3pg', youtubeUrl:'https://www.youtube.com/watch?v=rT7DgCr-3pg' },

  { id:'e2', name:'Push-Ups', bodyPart:'Chest', type:'Strength', icon:'💪', difficulty:'easy',
    met:3.8, calories_per_set:8,
    muscles:['Pectoralis Major','Triceps','Core'],
    description:'A classic bodyweight exercise requiring zero equipment. Incredible for building foundational chest, shoulder, and tricep strength.',
    tips:'Keep core tight. Lower chest to the ground. Squeeze chest at the top. Vary hand width for different emphasis.',
    youtubeId:'IODxDxX7oi4', youtubeUrl:'https://www.youtube.com/watch?v=IODxDxX7oi4' },

  { id:'e3', name:'Incline Dumbbell Press', bodyPart:'Chest', type:'Strength', icon:'💎', difficulty:'medium',
    met:5.5, calories_per_set:14,
    muscles:['Upper Pectoralis','Anterior Deltoid','Triceps'],
    description:'Targets the upper chest at a 30–45° incline. Essential for a full, rounded chest development and superior upper-chest thickness.',
    tips:'Set bench to 30-45°. Control the dumbbells on the way down. Press up and slightly inward.',
    youtubeId:'8iPEnn-ltC8', youtubeUrl:'https://www.youtube.com/watch?v=8iPEnn-ltC8' },

  { id:'e4', name:'Cable Chest Fly', bodyPart:'Chest', type:'Strength', icon:'🔄', difficulty:'medium',
    met:4.5, calories_per_set:10,
    muscles:['Pectoralis Major','Anterior Deltoid'],
    description:'A cable fly provides constant tension through the entire range of motion, maximising chest muscle activation and stretch under load.',
    tips:'Keep slight bend in elbows. Lead with elbows not wrists. Feel the stretch at the bottom and squeeze hard at top.',
    youtubeId:'tO5CK-PDFKY', youtubeUrl:'https://www.youtube.com/watch?v=tO5CK-PDFKY' },

  // BACK
  { id:'e5', name:'Pull-Ups', bodyPart:'Back', type:'Strength', icon:'🦍', difficulty:'hard',
    met:8.0, calories_per_set:18,
    muscles:['Latissimus Dorsi','Biceps','Rear Deltoid','Rhomboids'],
    description:'The ultimate back-builder. Pull-ups develop width, thickness, and grip strength simultaneously while being a true test of relative strength.',
    tips:'Dead hang start. Engage lats before pulling. Drive elbows toward hips. Full extension at bottom.',
    youtubeId:'eGo4IYlbE5g', youtubeUrl:'https://www.youtube.com/watch?v=eGo4IYlbE5g' },

  { id:'e6', name:'Deadlift', bodyPart:'Back', type:'Strength', icon:'🏆', difficulty:'hard',
    met:6.0, calories_per_set:22,
    muscles:['Entire Posterior Chain','Erector Spinae','Glutes','Hamstrings','Traps'],
    description:'The king of all lifts. The deadlift works more muscle groups than any other exercise, building total body strength, power, and real-world functionality.',
    tips:'Hip hinge, not squat. Bar over mid-foot. Neutral spine throughout. Drive floor away. Hips and shoulders rise together.',
    youtubeId:'op9kVnSso6Q', youtubeUrl:'https://www.youtube.com/watch?v=op9kVnSso6Q' },

  { id:'e7', name:'Barbell Row', bodyPart:'Back', type:'Strength', icon:'🔩', difficulty:'medium',
    met:5.5, calories_per_set:16,
    muscles:['Latissimus Dorsi','Rhomboids','Rear Deltoid','Biceps'],
    description:'A fundamental compound pull exercise for building a thick, dense back. The barbell row develops the middle and lower traps and all pulling muscles.',
    tips:'Hinge forward 45-70°. Pull to lower chest/upper abdomen. Squeeze shoulder blades at top. Control the negative.',
    youtubeId:'G8l_8chR5BE', youtubeUrl:'https://www.youtube.com/watch?v=G8l_8chR5BE' },

  { id:'e8', name:'Lat Pulldown', bodyPart:'Back', type:'Strength', icon:'📐', difficulty:'easy',
    met:4.5, calories_per_set:12,
    muscles:['Latissimus Dorsi','Biceps','Teres Major'],
    description:'A machine-based back-width builder, ideal for beginners and as an accessory lift. Mimics the pull-up movement with adjustable resistance.',
    tips:'Lean back slightly. Pull to upper chest. Drive elbows down and back. Full stretch at the top.',
    youtubeId:'CAwf7n6Luuc', youtubeUrl:'https://www.youtube.com/watch?v=CAwf7n6Luuc' },

  // LEGS
  { id:'e9', name:'Barbell Back Squat', bodyPart:'Legs', type:'Strength', icon:'🦵', difficulty:'hard',
    met:7.0, calories_per_set:25,
    muscles:['Quadriceps','Glutes','Hamstrings','Core','Erector Spinae'],
    description:'The foundational lower body exercise and one of the "big three" powerlifts. Squats build total body strength, muscle mass, and athleticism.',
    tips:'High-bar: bar on traps. Low-bar: bar on rear delts. Knees out. Hit parallel or below. Drive through heels.',
    youtubeId:'ultWZbUMPL8', youtubeUrl:'https://www.youtube.com/watch?v=ultWZbUMPL8' },

  { id:'e10', name:'Romanian Deadlift', bodyPart:'Legs', type:'Strength', icon:'🔑', difficulty:'medium',
    met:5.5, calories_per_set:18,
    muscles:['Hamstrings','Glutes','Erector Spinae'],
    description:'The RDL is the ultimate hamstring-builder. Unlike the conventional deadlift, it maximises the stretch under load on the hamstrings and glutes.',
    tips:'Push hips back (hip hinge). Slight knee bend. Bar stays close to legs. Feel hamstring stretch. Neutral spine always.',
    youtubeId:'JCXUYuzwNrM', youtubeUrl:'https://www.youtube.com/watch?v=JCXUYuzwNrM' },

  { id:'e11', name:'Lunges', bodyPart:'Legs', type:'Strength', icon:'🚶', difficulty:'easy',
    met:4.0, calories_per_set:12,
    muscles:['Quadriceps','Glutes','Hamstrings','Calves'],
    description:'A unilateral leg exercise that corrects imbalances, improves balance, and trains each leg independently. Excellent for athletic development.',
    tips:'Step forward, lower back knee to near floor. Front knee tracks over toes. Drive through front heel to return.',
    youtubeId:'D7KaRcUTQeE', youtubeUrl:'https://www.youtube.com/watch?v=D7KaRcUTQeE' },

  { id:'e12', name:'Leg Press', bodyPart:'Legs', type:'Strength', icon:'⚙️', difficulty:'easy',
    met:5.0, calories_per_set:15,
    muscles:['Quadriceps','Glutes','Hamstrings'],
    description:'A machine-based compound leg exercise allowing heavy loading with reduced spinal stress. Great for building quad mass and as a squat supplement.',
    tips:'Feet shoulder-width. Do NOT lock knees at top. Full range of motion. Adjust foot position to target quads vs glutes.',
    youtubeId:'IZxyjW7MPJQ', youtubeUrl:'https://www.youtube.com/watch?v=IZxyjW7MPJQ' },

  // SHOULDERS
  { id:'e13', name:'Overhead Press', bodyPart:'Shoulders', type:'Strength', icon:'🎯', difficulty:'hard',
    met:6.0, calories_per_set:18,
    muscles:['Anterior Deltoid','Medial Deltoid','Triceps','Upper Traps'],
    description:'The overhead press is the primary shoulder compound exercise and a true test of upper body pressing power. Builds shoulders, traps, and triceps.',
    tips:'Bar in front of face at chin. Grip just outside shoulder-width. Brace core. Press to full lockout overhead.',
    youtubeId:'_RlRDWO2jfg', youtubeUrl:'https://www.youtube.com/watch?v=_RlRDWO2jfg' },

  { id:'e14', name:'Lateral Raises', bodyPart:'Shoulders', type:'Strength', icon:'🦅', difficulty:'easy',
    met:3.5, calories_per_set:8,
    muscles:['Medial Deltoid','Supraspinatus'],
    description:'The isolation exercise for building shoulder width. Lateral raises are essential for creating the "capped shoulder" 3D look.',
    tips:'Slight bend in elbows. Lead with elbows. Raise to parallel. Controlled descent. Use lighter weights; feel the squeeze.',
    youtubeId:'3VcKaXpzqRo', youtubeUrl:'https://www.youtube.com/watch?v=3VcKaXpzqRo' },

  { id:'e15', name:'Face Pulls', bodyPart:'Shoulders', type:'Strength', icon:'🤸', difficulty:'easy',
    met:3.0, calories_per_set:7,
    muscles:['Rear Deltoid','Rotator Cuff','Rhomboids','Traps'],
    description:'An underrated exercise critical for shoulder health and posture. Face pulls strengthen the rear delts and external rotators to prevent injury.',
    tips:'Cable at face height. Pull to face with elbows flared high. Externally rotate at end. Squeeze rear delts.',
    youtubeId:'rep-qVOkqgk', youtubeUrl:'https://www.youtube.com/watch?v=rep-qVOkqgk' },

  // ARMS
  { id:'e16', name:'Barbell Bicep Curl', bodyPart:'Arms', type:'Strength', icon:'💪', difficulty:'easy',
    met:3.5, calories_per_set:9,
    muscles:['Biceps Brachii','Brachialis','Brachioradialis'],
    description:'The classic arm exercise. Barbell curls allow maximum loading for the biceps and are the staple of any arm-building program.',
    tips:'Elbows stationary at sides. Full range: full extension to full contraction. Squeeze hard at top. Slow the negative.',
    youtubeId:'ykJmrZ5v0Oo', youtubeUrl:'https://www.youtube.com/watch?v=ykJmrZ5v0Oo' },

  { id:'e17', name:'Tricep Dips', bodyPart:'Arms', type:'Strength', icon:'📌', difficulty:'medium',
    met:5.0, calories_per_set:14,
    muscles:['Triceps Brachii','Anterior Deltoid','Pectoralis Minor'],
    description:'Bodyweight compound movement for tricep mass and strength. Dips are to the triceps what pull-ups are to the back — a pure strength indicator.',
    tips:'Lean slightly forward for chest. Stay upright for triceps. Full range: upper arms parallel to floor at bottom.',
    youtubeId:'2z8JmcrW-As', youtubeUrl:'https://www.youtube.com/watch?v=2z8JmcrW-As' },

  { id:'e18', name:'Skull Crushers', bodyPart:'Arms', type:'Strength', icon:'💀', difficulty:'medium',
    met:4.0, calories_per_set:10,
    muscles:['Triceps Brachii (Long Head)','Lateral Head'],
    description:'A lying triceps extension that places incredible stretch on the long head of the triceps — the largest portion of the muscle.',
    tips:'EZ-bar or dumbbells. Lower to forehead level. Only forearms move. Keep upper arms vertical. Full extension at top.',
    youtubeId:'l3oxjpJh9XY', youtubeUrl:'https://www.youtube.com/watch?v=l3oxjpJh9XY' },

  // CORE
  { id:'e19', name:'Plank', bodyPart:'Core', type:'Strength', icon:'🪵', difficulty:'easy',
    met:4.0, calories_per_set:5,
    muscles:['Rectus Abdominis','Transversus Abdominis','Obliques','Erector Spinae'],
    description:'The plank is the gold standard isometric core exercise. It builds genuine anti-extension core stability, which transfers to every lift.',
    tips:'Elbows under shoulders. Straight line head to heels. Squeeze glutes, quads, abs. Breathe. Do not let hips drop.',
    youtubeId:'pSHjTRCQxIw', youtubeUrl:'https://www.youtube.com/watch?v=pSHjTRCQxIw' },

  { id:'e20', name:'Ab Wheel Rollout', bodyPart:'Core', type:'Strength', icon:'⚙️', difficulty:'hard',
    met:5.0, calories_per_set:12,
    muscles:['Rectus Abdominis','Obliques','Hip Flexors','Latissimus Dorsi'],
    description:'Arguably the most effective core exercise. The rollout trains anti-extension at extreme range, building incredible core strength and stability.',
    tips:'Start from knees. Brace hard. Control the rollout. Abs pull you back — do not use momentum. Progress to standing.',
    youtubeId:'_RlRDWO2jfg', youtubeUrl:'https://www.youtube.com/watch?v=PIIXRiKuIDM' },

  { id:'e21', name:'Russian Twists', bodyPart:'Core', type:'Strength', icon:'🌀', difficulty:'medium',
    met:3.5, calories_per_set:8,
    muscles:['Obliques','Rectus Abdominis','Hip Flexors'],
    description:'A rotational core exercise that specifically targets the obliques. Great for sport-specific rotational power and a defined waist.',
    tips:'Lean back 45°. Feet elevated or on floor. Rotate from core, not just arms. Touch weight to ground each side.',
    youtubeId:'wkD8rjkodUI', youtubeUrl:'https://www.youtube.com/watch?v=wkD8rjkodUI' },

  // CARDIO
  { id:'e22', name:'Running', bodyPart:'Cardio', type:'Cardio', icon:'🏃', difficulty:'medium',
    met:9.8, calories_per_set:0,
    muscles:['Quadriceps','Calves','Hamstrings','Glutes','Core'],
    description:'Running is the most efficient calorie-burning exercise. It improves cardiovascular fitness, VO2 max, and releases powerful mood-boosting endorphins.',
    tips:'Land midfoot, not heel. Run tall. Swing arms forward, not across body. Breathe rhythmically. Build mileage gradually.',
    youtubeId:'wFPSFtbKoP4', youtubeUrl:'https://www.youtube.com/watch?v=wFPSFtbKoP4' },

  { id:'e23', name:'Burpees', bodyPart:'Full Body', type:'HIIT', icon:'🔥', difficulty:'hard',
    met:8.0, calories_per_set:12,
    muscles:['Full Body','Quadriceps','Chest','Core','Shoulders'],
    description:'The ultimate full-body conditioning exercise. Burpees combine a squat, push-up, and jump — burning enormous calories and building explosive power.',
    tips:'Explosive jump. Land softly. Immediate push-up. Keep core tight throughout. Breathe on the jump.',
    youtubeId:'818GOfyK6XQ', youtubeUrl:'https://www.youtube.com/watch?v=818GOfyK6XQ' },

  { id:'e24', name:'Jump Rope', bodyPart:'Cardio', type:'Cardio', icon:'🪢', difficulty:'medium',
    met:12.3, calories_per_set:0,
    muscles:['Calves','Shoulders','Core'],
    description:'Jump rope burns more calories per minute than most other cardio exercises. It also improves coordination, agility, and foot speed.',
    tips:'Jump on balls of feet. Small, controlled jumps — just enough to clear the rope. Wrists do the work, not arms.',
    youtubeId:'FJmRQ5iTXKE', youtubeUrl:'https://www.youtube.com/watch?v=FJmRQ5iTXKE' },

  { id:'e25', name:'Cycling', bodyPart:'Cardio', type:'Cardio', icon:'🚴', difficulty:'easy',
    met:8.0, calories_per_set:0,
    muscles:['Quadriceps','Hamstrings','Calves','Glutes'],
    description:'Low-impact cardio that is easy on joints while providing excellent cardiovascular and lower body conditioning. Great for active recovery.',
    tips:'Seat height: slight knee bend at bottom. Engage core. Steady cadence. Interval training on bike maximises benefits.',
    youtubeId:'VGKYhsBqzHo', youtubeUrl:'https://www.youtube.com/watch?v=VGKYhsBqzHo' },

  // GLUTES
  { id:'e26', name:'Hip Thrust', bodyPart:'Glutes', type:'Strength', icon:'🍑', difficulty:'medium',
    met:5.0, calories_per_set:15,
    muscles:['Gluteus Maximus','Hamstrings','Core'],
    description:'The hip thrust is the most effective glute isolation exercise. It allows heavy loading in a shortened glute position, maximising muscle activation.',
    tips:'Upper back on bench. Bar over hip crease with pad. Drive through heels. Squeeze glutes hard at top.',
    youtubeId:'xDmFkJxPzeM', youtubeUrl:'https://www.youtube.com/watch?v=xDmFkJxPzeM' },

  // FULL BODY
  { id:'e27', name:'Kettlebell Swing', bodyPart:'Full Body', type:'HIIT', icon:'⚡', difficulty:'medium',
    met:9.0, calories_per_set:16,
    muscles:['Glutes','Hamstrings','Core','Shoulders','Forearms'],
    description:'The kettlebell swing is a ballistic hip hinge that develops explosive power, cardiovascular fitness, and posterior chain strength simultaneously.',
    tips:'It\'s a hip hinge, not a squat. Hike KB back. Explosive hip snap. Arms guide the swing. Brace core at top.',
    youtubeId:'YSxHifyI6s8', youtubeUrl:'https://www.youtube.com/watch?v=YSxHifyI6s8' },

  { id:'e28', name:'Mountain Climbers', bodyPart:'Full Body', type:'HIIT', icon:'⛰️', difficulty:'medium',
    met:8.0, calories_per_set:10,
    muscles:['Core','Shoulders','Quadriceps','Hip Flexors'],
    description:'A dynamic plank variation that builds core strength, cardio endurance, and burns significant calories. A HIIT staple.',
    tips:'High plank position. Drive knees toward chest alternately. Keep hips level. Core braced throughout.',
    youtubeId:'nmwgirgXLYM', youtubeUrl:'https://www.youtube.com/watch?v=nmwgirgXLYM' },
];

// ===================== EXERCISE-TO-LIST MAPPING =====================
const EXERCISE_LIST_BY_BODY = {};
EXERCISE_DB.forEach(ex => {
  if (!EXERCISE_LIST_BY_BODY[ex.bodyPart]) EXERCISE_LIST_BY_BODY[ex.bodyPart] = [];
  EXERCISE_LIST_BY_BODY[ex.bodyPart].push(ex.name);
});

// MET values for calorie calculation (calories = MET × weight_kg × duration_hours)
const MET_VALUES = {
  'Running': 9.8, 'Cycling': 8.0, 'Jump Rope': 12.3, 'Burpees': 8.0,
  'Bench Press': 6.0, 'Deadlift': 6.0, 'Squat': 7.0, 'Pull-Ups': 8.0,
  'default_Strength': 5.0, 'default_Cardio': 8.0, 'default_HIIT': 8.5,
  'default_Flexibility': 2.5, 'default_Yoga': 3.0, 'default': 4.0
};

// ===================== LOCAL STORAGE =====================
const STORAGE_KEY = 'fittrack_workouts_v2';

function getWorkouts() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function saveWorkouts(workouts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}

function addWorkout(workout) {
  const workouts = getWorkouts();
  workouts.unshift(workout);
  saveWorkouts(workouts);
}

function deleteWorkout(id) {
  const workouts = getWorkouts().filter(w => w.id !== id);
  saveWorkouts(workouts);
}

// ===================== CALORIE CALCULATION =====================
function estimateCalories(exerciseName, type, durationMin, sets, reps, bodyWeightKg) {
  bodyWeightKg = bodyWeightKg || 75;
  durationMin  = durationMin  || (sets * reps * 0.05 + sets * 1.5); // estimate if not provided
  const hours  = durationMin / 60;
  let met = MET_VALUES[exerciseName] || MET_VALUES[`default_${type}`] || MET_VALUES['default'];
  const calories = Math.round(met * bodyWeightKg * hours);
  return Math.max(calories, 5);
}

// ===================== STATE =====================
let currentStep = 1;
let selectedMood = '💪 Crushed it';
let currentLibFilter = 'All';
let chartBodyPart, chartWeekly, chartRepCalories, chartRepType, chartRepBodyPart, chartRepVolume;

// ===================== PARTICLES =====================
function initParticles() {
  const container = document.getElementById('particles-container');
  const colors = ['#8b5cf6','#06b6d4','#ec4899','#10b981'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    p.style.cssText = `width:${size}px;height:${size}px;background:${color};left:${left}%;animation-duration:${duration}s;animation-delay:${delay}s;`;
    container.appendChild(p);
  }
}

// ===================== NAVIGATION =====================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveNav();
  });

  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      const sectionId = e.currentTarget.dataset.section;
      if (sectionId) { e.preventDefault(); scrollToSection(sectionId); }
      navLinks.classList.remove('open');
    });
  });

  document.getElementById('quickLogBtn').addEventListener('click', () => {
    document.getElementById('quickLogModal').classList.add('open');
  });
}

function updateActiveNav() {
  const sections = ['hero','dashboard','log-workout','library','reports','health-hub'];
  const fromTop = window.scrollY + 100;
  let current = 'dashboard';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= fromTop) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
}

window.scrollToSection = function(id) {
  const el = document.getElementById(id);
  if (el) { el.scrollIntoView({ behavior:'smooth' }); document.getElementById('navLinks').classList.remove('open'); }
};

// ===================== FORM STEPS =====================
function updateStepIndicators(step) {
  for (let i = 1; i <= 3; i++) {
    const ind = document.getElementById(`step${i}ind`);
    ind.classList.toggle('active', i === step);
    ind.classList.toggle('done', i < step);
  }
}

window.goToStep = function(step) {
  if (step === 2) {
    const exerciseName = document.getElementById('exerciseName').value || document.getElementById('customExercise').value;
    if (!exerciseName && !document.getElementById('customExercise').value) {
      const bodyP = document.getElementById('bodyPart').value;
      const exType = document.getElementById('exerciseType').value;
      if (!bodyP && !exType) { showToast('Please select an exercise type or body part first', 'error'); return; }
    }
    recalcCalories();
  }
  if (step === 3) {
    buildConfirmSummary();
  }
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
  document.getElementById(`formStep${step}`).classList.add('active');
  currentStep = step;
  updateStepIndicators(step);
};

function buildConfirmSummary() {
  const name = document.getElementById('customExercise').value || document.getElementById('exerciseName').value || 'Custom Exercise';
  const type = document.getElementById('exerciseType').value;
  const bodyP = document.getElementById('bodyPart').value;
  const sets = document.getElementById('sets').value;
  const reps = document.getElementById('reps').value;
  const weight = document.getElementById('weight').value;
  const duration = document.getElementById('duration').value;
  const yt = document.getElementById('youtubeLink').value;
  const cals = document.getElementById('calorieEstimate').textContent;

  const rows = [
    ['Exercise', name],
    ['Type', type || '—'],
    ['Body Part', bodyP || '—'],
    ['Sets × Reps', sets && reps ? `${sets} × ${reps}` : (sets || reps || '—')],
    ['Weight', weight ? `${weight} kg` : 'Bodyweight'],
    ['Duration', duration ? `${duration} min` : '—'],
    ['Est. Calories', cals],
    ['YouTube', yt ? '✅ Link provided' : '—'],
  ];

  const html = rows.map(([l, v]) => `<div class="confirm-row"><span class="confirm-label">${l}</span><span class="confirm-value">${v}</span></div>`).join('');
  document.getElementById('confirmSummary').innerHTML = html;
}

window.recalcCalories = function() {
  const name = document.getElementById('exerciseName').value || document.getElementById('customExercise').value;
  const type = document.getElementById('exerciseType').value;
  const sets = parseInt(document.getElementById('sets').value) || 3;
  const reps = parseInt(document.getElementById('reps').value) || 10;
  const duration = parseInt(document.getElementById('duration').value) || 0;
  const bw = parseFloat(document.getElementById('bodyWeight').value) || 75;
  const cals = estimateCalories(name, type, duration, sets, reps, bw);
  document.getElementById('calorieEstimate').textContent = `${cals} kcal`;
};

// ===================== MOOD PICKER =====================
function initMoodPicker() {
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedMood = btn.dataset.mood;
    });
  });
}

// ===================== EXERCISE SELECT =====================
window.updateExerciseList = function() {
  const bodyP = document.getElementById('bodyPart').value;
  const select = document.getElementById('exerciseName');
  select.innerHTML = '<option value="">-- Select exercise --</option>';
  const exercises = bodyP ? EXERCISE_DB.filter(e => e.bodyPart === bodyP) : EXERCISE_DB;
  exercises.forEach(ex => {
    const opt = document.createElement('option');
    opt.value = ex.name;
    opt.textContent = ex.name;
    select.appendChild(opt);
  });
};

// ===================== SAVE WORKOUT =====================
function initWorkoutForm() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('workoutDate').value = today;

  // Set report date defaults
  const d = new Date();
  const from = new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split('T')[0];
  document.getElementById('reportFrom').value = from;
  document.getElementById('reportTo').value = today;

  document.getElementById('workoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('customExercise').value.trim() || document.getElementById('exerciseName').value;
    if (!name) { showToast('Please enter an exercise name', 'error'); return; }

    const sets     = parseInt(document.getElementById('sets').value) || 0;
    const reps     = parseInt(document.getElementById('reps').value) || 0;
    const weight   = parseFloat(document.getElementById('weight').value) || 0;
    const duration = parseInt(document.getElementById('duration').value) || 0;
    const bw       = parseFloat(document.getElementById('bodyWeight').value) || 75;
    const type     = document.getElementById('exerciseType').value;
    const bodyP    = document.getElementById('bodyPart').value;
    const date     = document.getElementById('workoutDate').value;
    const yt       = document.getElementById('youtubeLink').value.trim();
    const notes    = document.getElementById('notes').value.trim();
    const calories = estimateCalories(name, type, duration, sets, reps, bw);

    const workout = {
      id: `w_${Date.now()}_${Math.random().toString(36).substr(2,6)}`,
      name, type, bodyPart: bodyP, sets, reps, weight, duration, calories,
      bodyWeight: bw, date, youtubeLink: yt, notes, mood: selectedMood,
      createdAt: new Date().toISOString()
    };

    addWorkout(workout);
    renderWorkoutLog();
    updateDashboard();
    updateHeroStats();
    updateFooterStats();
    updateReports();
    resetForm();
    showToast(`✅ ${name} saved! ${calories} kcal burned`, 'success');
    goToStep(1);
  });

  // Live calorie recalc
  ['sets','reps','duration','bodyWeight','exerciseName','customExercise'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', recalcCalories);
  });
}

function resetForm() {
  document.getElementById('workoutForm').reset();
  document.getElementById('calorieEstimate').textContent = '0 kcal';
  document.getElementById('customExercise').value = '';
  document.getElementById('exerciseName').innerHTML = '<option value="">-- Select exercise --</option>';
  selectedMood = '💪 Crushed it';
  document.querySelectorAll('.mood-btn').forEach((b,i) => b.classList.toggle('active', i===0));
  document.getElementById('workoutDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('bodyWeight').value = 75;
}

// ===================== RENDER WORKOUT LOG =====================
window.filterLog = function(filter, btn) {
  document.querySelectorAll('.filter-pills .pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  renderWorkoutLog(filter);
};

function renderWorkoutLog(filter='all') {
  let workouts = getWorkouts();
  if (filter !== 'all') workouts = workouts.filter(w => w.type === filter);

  const container = document.getElementById('workoutLog');
  if (!workouts.length) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">📋</span><p>No workouts ${filter !== 'all' ? 'of this type ' : ''}logged yet!</p></div>`;
    return;
  }
  container.innerHTML = workouts.map(w => renderLogEntry(w)).join('');
}

function renderLogEntry(w) {
  const d = w.date ? new Date(w.date + 'T12:00:00').toLocaleDateString('en-US', {weekday:'short',month:'short',day:'numeric'}) : '';
  const vol = w.sets && w.reps && w.weight ? `${(w.sets*w.reps*w.weight).toFixed(0)}kg vol` : '';
  const ytHtml = w.youtubeLink ? `<a class="yt-link" href="${escHtml(w.youtubeLink)}" target="_blank" rel="noopener">▶ YouTube Demo</a>` : '';

  return `
    <div class="log-entry" id="entry_${w.id}">
      <div class="log-entry-header">
        <div>
          <div class="log-entry-title">${escHtml(w.name)}</div>
          <div class="log-entry-date">${d}${w.mood ? ' · ' + w.mood : ''}</div>
        </div>
        <div class="log-entry-actions">
          <button class="log-action-btn del" onclick="removeEntry('${w.id}')" title="Delete">🗑️</button>
        </div>
      </div>
      <div class="log-entry-meta">
        ${w.bodyPart ? `<span class="log-tag">${w.bodyPart}</span>` : ''}
        ${w.type ? `<span class="log-tag cyan">${w.type}</span>` : ''}
        ${w.sets ? `<span class="log-tag green">${w.sets} sets</span>` : ''}
        ${w.reps ? `<span class="log-tag green">× ${w.reps} reps</span>` : ''}
        ${w.weight ? `<span class="log-tag orange">${w.weight} kg</span>` : ''}
        ${w.duration ? `<span class="log-tag pink">${w.duration} min</span>` : ''}
        <span class="recent-calories">🔥 ${w.calories} kcal</span>
      </div>
      ${vol ? `<div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.25rem;">Total volume: ${vol}</div>` : ''}
      ${ytHtml}
      ${w.notes ? `<div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.25rem;font-style:italic;">"${escHtml(w.notes)}"</div>` : ''}
    </div>`;
}

window.removeEntry = function(id) {
  if (!confirm('Delete this workout entry?')) return;
  deleteWorkout(id);
  renderWorkoutLog();
  updateDashboard();
  updateHeroStats();
  updateFooterStats();
  updateReports();
  showToast('Workout deleted', '');
};

window.confirmClearLog = function() {
  if (!confirm('Clear ALL workout history? This cannot be undone.')) return;
  saveWorkouts([]);
  renderWorkoutLog();
  updateDashboard();
  updateHeroStats();
  updateFooterStats();
  updateReports();
  showToast('All workouts cleared', '');
};

window.exportWorkouts = function() {
  const workouts = getWorkouts();
  if (!workouts.length) { showToast('No workouts to export', 'error'); return; }
  const headers = 'Date,Exercise,Type,Body Part,Sets,Reps,Weight(kg),Duration(min),Calories,Mood,Notes';
  const rows = workouts.map(w =>
    [w.date,w.name,w.type,w.bodyPart,w.sets,w.reps,w.weight,w.duration,w.calories,w.mood,w.notes].map(v => `"${v||''}"`).join(',')
  );
  const csv = [headers,...rows].join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download='fittrack_workouts.csv'; a.click();
  URL.revokeObjectURL(url);
  showToast('📥 CSV downloaded!', 'success');
};

// ===================== DASHBOARD =====================
function updateDashboard() {
  const workouts = getWorkouts();
  const totalCals = workouts.reduce((s,w) => s + (w.calories||0), 0);
  const totalSets = workouts.reduce((s,w) => s + (w.sets||0), 0);
  const totalVol  = workouts.reduce((s,w) => s + ((w.sets||0)*(w.reps||0)*(w.weight||0)), 0);

  animateNumber('dashTotalWorkouts', workouts.length);
  animateNumber('dashTotalCalories', totalCals);
  animateNumber('dashTotalSets', totalSets);
  animateNumber('dashTotalWeight', Math.round(totalVol));

  renderRecentWorkouts(workouts.slice(0, 6));
  renderBodyPartChart(workouts);
  renderWeeklyChart(workouts);
}

function updateHeroStats() {
  const workouts = getWorkouts();
  const totalCals = workouts.reduce((s,w) => s + (w.calories||0), 0);
  const totalSets = workouts.reduce((s,w) => s + (w.sets||0), 0);
  animateNumber('heroTotalWorkouts', workouts.length);
  animateNumber('heroTotalCalories', totalCals);
  animateNumber('heroTotalSets', totalSets);
}

function updateFooterStats() {
  const workouts = getWorkouts();
  const totalCals = workouts.reduce((s,w) => s + (w.calories||0), 0);
  document.getElementById('footerWorkouts').textContent = workouts.length;
  document.getElementById('footerCalories').textContent = totalCals.toLocaleString();
}

function animateNumber(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = parseInt(el.textContent.replace(/,/g,'')) || 0;
  const diff = target - start;
  const steps = 30;
  let i = 0;
  const timer = setInterval(() => {
    i++;
    el.textContent = Math.round(start + diff * (i/steps)).toLocaleString();
    if (i >= steps) { el.textContent = target.toLocaleString(); clearInterval(timer); }
  }, 16);
}

function renderRecentWorkouts(workouts) {
  const container = document.getElementById('recentWorkoutsList');
  if (!workouts.length) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">🏋️</span><p>No workouts yet. Start logging!</p></div>`;
    return;
  }
  const icons = { Chest:'🏋️', Back:'🦍', Legs:'🦵', Shoulders:'🎯', Arms:'💪', Core:'🪵', Glutes:'🍑', 'Full Body':'⚡', Cardio:'🏃' };
  container.innerHTML = workouts.map(w => `
    <div class="recent-item">
      <span class="recent-icon">${icons[w.bodyPart] || '💪'}</span>
      <div class="recent-info">
        <div class="recent-name">${escHtml(w.name)}</div>
        <div class="recent-meta">${w.bodyPart||''} · ${w.date ? new Date(w.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}) : ''}</div>
      </div>
      <span class="recent-calories">🔥 ${w.calories} kcal</span>
    </div>`).join('');
}

// ===================== CHARTS =====================
const CHART_COLORS = {
  purple: 'rgba(139,92,246,0.8)',
  cyan:   'rgba(6,182,212,0.8)',
  pink:   'rgba(236,72,153,0.8)',
  green:  'rgba(16,185,129,0.8)',
  orange: 'rgba(245,158,11,0.8)',
};

const CHART_DEFAULTS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Outfit', size: 12 } } } },
  scales: {
    x: { ticks: { color: '#64748b', font: { family: 'Outfit' } }, grid: { color: 'rgba(255,255,255,0.04)' } },
    y: { ticks: { color: '#64748b', font: { family: 'Outfit' } }, grid: { color: 'rgba(255,255,255,0.04)' } }
  }
};

function renderBodyPartChart(workouts) {
  const counts = {};
  workouts.forEach(w => { if (w.bodyPart) counts[w.bodyPart] = (counts[w.bodyPart]||0) + 1; });
  const labels = Object.keys(counts);
  const data   = Object.values(counts);
  if (chartBodyPart) chartBodyPart.destroy();
  const ctx = document.getElementById('bodyPartChart').getContext('2d');
  chartBodyPart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: ['#8b5cf6','#06b6d4','#ec4899','#10b981','#f59e0b','#ef4444','#a78bfa','#34d399'], borderWidth: 2, borderColor: '#050812' }] },
    options: { responsive:true, maintainAspectRatio:false, plugins: { legend: { position:'right', labels:{ color:'#94a3b8', font:{family:'Outfit',size:11}, padding:12, usePointStyle:true } } } }
  });
}

function renderWeeklyChart(workouts) {
  const days = [];
  const cals = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    const label = d.toLocaleDateString('en-US',{weekday:'short'});
    const dayTotal = workouts.filter(w => w.date === ds).reduce((s,w) => s + (w.calories||0), 0);
    days.push(label); cals.push(dayTotal);
  }
  if (chartWeekly) chartWeekly.destroy();
  const ctx = document.getElementById('weeklyCaloriesChart').getContext('2d');
  chartWeekly = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [{
        label: 'Calories Burned',
        data: cals,
        backgroundColor: cals.map(c => c > 0 ? 'rgba(139,92,246,0.7)' : 'rgba(139,92,246,0.15)'),
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: { ...CHART_DEFAULTS, plugins: { ...CHART_DEFAULTS.plugins, legend: { display: false } } }
  });
}

// ===================== REPORTS =====================
window.updateReports = function() {
  const from = document.getElementById('reportFrom').value;
  const to   = document.getElementById('reportTo').value;
  let workouts = getWorkouts();
  if (from) workouts = workouts.filter(w => w.date && w.date >= from);
  if (to)   workouts = workouts.filter(w => w.date && w.date <= to);

  const totalCals = workouts.reduce((s,w) => s + (w.calories||0), 0);
  const totalSets = workouts.reduce((s,w) => s + (w.sets||0), 0);
  const totalVol  = workouts.reduce((s,w) => s + ((w.sets||0)*(w.reps||0)*(w.weight||0)), 0);

  document.getElementById('reportWorkouts').textContent = workouts.length;
  document.getElementById('reportCalories').textContent = totalCals.toLocaleString();
  document.getElementById('reportSets').textContent = totalSets;
  document.getElementById('reportVolume').textContent = Math.round(totalVol).toLocaleString();
  document.getElementById('reportCount').textContent = `${workouts.length} entries`;

  renderReportTable(workouts);
  renderReportCaloriesChart(workouts);
  renderReportTypeChart(workouts);
  renderReportBodyPartChart(workouts);
  renderReportVolumeChart(workouts);
};

function renderReportTable(workouts) {
  const tbody = document.getElementById('reportTableBody');
  if (!workouts.length) { tbody.innerHTML = '<tr><td colspan="9" class="empty-table">No data for selected period</td></tr>'; return; }
  tbody.innerHTML = workouts.map(w => `
    <tr>
      <td>${w.date ? new Date(w.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : '—'}</td>
      <td>${escHtml(w.name)}</td>
      <td>${w.type||'—'}</td>
      <td>${w.bodyPart||'—'}</td>
      <td>${w.sets||'—'}</td>
      <td>${w.reps||'—'}</td>
      <td>${w.weight ? w.weight+' kg' : 'BW'}</td>
      <td style="color:var(--orange);font-weight:700">🔥 ${w.calories||0}</td>
      <td>${w.mood||'—'}</td>
    </tr>`).join('');
}

function renderReportCaloriesChart(workouts) {
  const grouped = {};
  workouts.forEach(w => { if (w.date) { grouped[w.date] = (grouped[w.date]||0) + (w.calories||0); } });
  const sorted = Object.keys(grouped).sort();
  if (chartRepCalories) chartRepCalories.destroy();
  const ctx = document.getElementById('reportCaloriesChart').getContext('2d');
  const grad = ctx.createLinearGradient(0,0,0,200);
  grad.addColorStop(0,'rgba(139,92,246,0.4)'); grad.addColorStop(1,'rgba(139,92,246,0)');
  chartRepCalories = new Chart(ctx, {
    type:'line',
    data:{ labels:sorted.map(d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})), datasets:[{ label:'Calories', data:sorted.map(d=>grouped[d]), borderColor:'#8b5cf6', backgroundColor:grad, fill:true, tension:0.4, pointBackgroundColor:'#8b5cf6', pointRadius:4 }] },
    options: CHART_DEFAULTS
  });
}

function renderReportTypeChart(workouts) {
  const counts = {};
  workouts.forEach(w => { if (w.type) counts[w.type] = (counts[w.type]||0) + 1; });
  if (chartRepType) chartRepType.destroy();
  const ctx = document.getElementById('reportTypeChart').getContext('2d');
  chartRepType = new Chart(ctx, {
    type:'pie',
    data:{ labels:Object.keys(counts), datasets:[{ data:Object.values(counts), backgroundColor:['#8b5cf6','#06b6d4','#ec4899','#10b981','#f59e0b','#ef4444'], borderWidth:2, borderColor:'#0d1425' }] },
    options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'right', labels:{ color:'#94a3b8', font:{family:'Outfit',size:11} } } } }
  });
}

function renderReportBodyPartChart(workouts) {
  const sets = {};
  workouts.forEach(w => { if (w.bodyPart) sets[w.bodyPart] = (sets[w.bodyPart]||0) + (w.sets||1); });
  if (chartRepBodyPart) chartRepBodyPart.destroy();
  const ctx = document.getElementById('reportBodyPartChart').getContext('2d');
  chartRepBodyPart = new Chart(ctx, {
    type:'bar',
    data:{ labels:Object.keys(sets), datasets:[{ label:'Total Sets', data:Object.values(sets), backgroundColor:'rgba(6,182,212,0.7)', borderRadius:8, borderSkipped:false }] },
    options:{ ...CHART_DEFAULTS, plugins:{ ...CHART_DEFAULTS.plugins, legend:{ display:false } } }
  });
}

function renderReportVolumeChart(workouts) {
  const grouped = {};
  workouts.forEach(w => { if (w.date) { const vol=(w.sets||0)*(w.reps||0)*(w.weight||0); grouped[w.date]=(grouped[w.date]||0)+vol; } });
  const sorted = Object.keys(grouped).sort();
  if (chartRepVolume) chartRepVolume.destroy();
  const ctx = document.getElementById('reportVolumeChart').getContext('2d');
  const grad = ctx.createLinearGradient(0,0,0,200);
  grad.addColorStop(0,'rgba(16,185,129,0.4)'); grad.addColorStop(1,'rgba(16,185,129,0)');
  chartRepVolume = new Chart(ctx, {
    type:'line',
    data:{ labels:sorted.map(d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})), datasets:[{ label:'Volume (kg)', data:sorted.map(d=>Math.round(grouped[d])), borderColor:'#10b981', backgroundColor:grad, fill:true, tension:0.4, pointBackgroundColor:'#10b981', pointRadius:4 }] },
    options: CHART_DEFAULTS
  });
}

window.exportReport = function() {
  showToast('💡 Tip: Use your browser Print → Save as PDF to export this page', '');
};

// ===================== EXERCISE LIBRARY =====================
function renderExerciseLibrary(filter='All', search='') {
  const grid = document.getElementById('exerciseLibraryGrid');
  let exercises = EXERCISE_DB;
  if (filter !== 'All') exercises = exercises.filter(e => e.bodyPart === filter || e.type === filter);
  if (search) {
    const q = search.toLowerCase();
    exercises = exercises.filter(e => e.name.toLowerCase().includes(q) || e.bodyPart.toLowerCase().includes(q) || e.muscles.some(m => m.toLowerCase().includes(q)));
  }

  if (!exercises.length) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span class="empty-icon">🔍</span><p>No exercises found. Try a different search.</p></div>';
    return;
  }

  const diffLabel = { easy:'Beginner', medium:'Intermediate', hard:'Advanced' };
  grid.innerHTML = exercises.map(ex => `
    <div class="ex-card" onclick="openExerciseModal('${ex.id}')">
      <div class="ex-card-top">
        <span class="ex-icon">${ex.icon}</span>
        <span class="ex-body-badge">${ex.bodyPart}</span>
      </div>
      <div class="ex-name">${ex.name}</div>
      <div class="ex-desc">${ex.description.substring(0,90)}...</div>
      <div class="ex-meta">
        <span class="ex-diff ${ex.difficulty}">${diffLabel[ex.difficulty]}</span>
        <span class="ex-cal">~${ex.calories_per_set} kcal/set</span>
        ${ex.youtubeUrl ? `<span class="ex-yt">▶ Video</span>` : ''}
      </div>
    </div>`).join('');
}

window.filterLibrary = function() {
  const search = document.getElementById('librarySearch').value;
  renderExerciseLibrary(currentLibFilter, search);
};

window.filterLibraryCategory = function(cat, btn) {
  document.querySelectorAll('[data-libfilter]').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  currentLibFilter = cat;
  filterLibrary();
};

// ===================== EXERCISE MODAL =====================
window.openExerciseModal = function(id) {
  const ex = EXERCISE_DB.find(e => e.id === id);
  if (!ex) return;
  const diffLabel = { easy:'Beginner', medium:'Intermediate', hard:'Advanced' };
  const ytId = ex.youtubeId;
  const ytSection = ytId
    ? `<div class="yt-embed"><iframe src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0" allow="autoplay;encrypted-media" allowfullscreen title="${ex.name} demo"></iframe></div>`
    : ex.youtubeUrl
      ? `<div class="yt-placeholder"><a href="${ex.youtubeUrl}" target="_blank" rel="noopener">▶ Watch "${ex.name}" on YouTube</a></div>`
      : '<p style="color:var(--text-muted);font-size:0.85rem">No video available for this exercise.</p>';

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-ex-header">
      <span class="modal-ex-icon">${ex.icon}</span>
      <div>
        <div class="modal-ex-title">${ex.name}</div>
        <div class="modal-ex-meta">
          <span class="log-tag">${ex.bodyPart}</span>
          <span class="log-tag cyan">${ex.type}</span>
          <span class="ex-diff ${ex.difficulty}">${diffLabel[ex.difficulty]}</span>
          <span class="ex-cal">~${ex.calories_per_set} kcal/set</span>
        </div>
      </div>
    </div>
    <div class="modal-section">
      <h4>About</h4>
      <p>${ex.description}</p>
    </div>
    <div class="modal-section">
      <h4>Muscles Targeted</h4>
      <div class="modal-muscles">${ex.muscles.map(m=>`<span class="muscle-tag">${m}</span>`).join('')}</div>
    </div>
    <div class="modal-section">
      <h4>Form Tips</h4>
      <p>${ex.tips}</p>
    </div>
    <div class="modal-section">
      <h4>📹 Video Demo</h4>
      ${ytSection}
    </div>
    <div class="modal-cta">
      <button class="btn-primary" onclick="logThisExercise('${ex.id}')">+ Log This Exercise</button>
      ${ex.youtubeUrl ? `<a href="${ex.youtubeUrl}" target="_blank" rel="noopener" class="btn-ghost">▶ Full YouTube</a>` : ''}
    </div>`;
  document.getElementById('exerciseModal').classList.add('open');
};

window.logThisExercise = function(id) {
  const ex = EXERCISE_DB.find(e => e.id === id);
  if (!ex) return;
  closeExerciseModal();
  scrollToSection('log-workout');
  setTimeout(() => {
    const bodyPartSel = document.getElementById('bodyPart');
    bodyPartSel.value = ex.bodyPart;
    updateExerciseList();
    document.getElementById('exerciseType').value = ex.type;
    setTimeout(() => {
      document.getElementById('exerciseName').value = ex.name;
      recalcCalories();
    }, 50);
  }, 400);
};

window.closeExerciseModal = function() {
  document.getElementById('exerciseModal').classList.remove('open');
};

window.closeModal = function(e) {
  if (e.target === document.getElementById('exerciseModal')) closeExerciseModal();
};

window.closeQuickLogModal = function() { document.getElementById('quickLogModal').classList.remove('open'); };
window.closeQuickLog = function(e) {
  if (e.target === document.getElementById('quickLogModal')) closeQuickLogModal();
};

// ===================== BMR CALCULATOR =====================
window.calculateBMR = function() {
  const age    = parseInt(document.getElementById('calcAge').value) || 25;
  const gender = document.getElementById('calcGender').value;
  const height = parseInt(document.getElementById('calcHeight').value) || 175;
  const weight = parseInt(document.getElementById('calcWeight').value) || 75;
  const activity = parseFloat(document.getElementById('calcActivity').value) || 1.55;

  // Mifflin-St Jeor
  let bmr = gender === 'male'
    ? 10*weight + 6.25*height - 5*age + 5
    : 10*weight + 6.25*height - 5*age - 161;

  const tdee = bmr * activity;

  document.getElementById('bmrValue').textContent  = `${Math.round(bmr).toLocaleString()} kcal/day`;
  document.getElementById('tdeeValue').textContent  = `${Math.round(tdee).toLocaleString()} kcal/day`;
  document.getElementById('loseValue').textContent  = `${Math.round(tdee-500).toLocaleString()} kcal/day`;
  document.getElementById('gainValue').textContent  = `${Math.round(tdee+300).toLocaleString()} kcal/day`;
  showToast('✅ BMR & TDEE calculated!', 'success');
};

// ===================== HEALTH HUB ACCORDION =====================
window.toggleTip = function(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.tip-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
};

// ===================== TOAST =====================
let toastTimeout;
window.showToast = function(msg, type='') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
};

// ===================== UTILITY =====================
function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ===================== INTERSECTION OBSERVER (scroll animations) =====================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.animation = 'fade-up 0.6s ease both'; e.target.style.opacity = '1'; }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.benefit-card, .nutrition-card, .split-card, .stat-card, .ex-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ===================== KEYBOARD SHORTCUTS =====================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeExerciseModal();
    closeQuickLogModal();
  }
});

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNavigation();
  initMoodPicker();
  initWorkoutForm();
  renderWorkoutLog();
  renderExerciseLibrary();
  updateDashboard();
  updateHeroStats();
  updateFooterStats();
  updateReports();
  initScrollAnimations();

  // Load sample data if first visit
  if (!getWorkouts().length) {
    const sampleData = [
      { id:'sample1', name:'Bench Press', type:'Strength', bodyPart:'Chest', sets:4, reps:10, weight:80, duration:45, calories:320, mood:'💪 Crushed it', date: new Date(Date.now()-86400000).toISOString().split('T')[0], youtubeLink:'https://www.youtube.com/watch?v=rT7DgCr-3pg', notes:'New PR!', createdAt: new Date().toISOString() },
      { id:'sample2', name:'Pull-Ups', type:'Strength', bodyPart:'Back', sets:3, reps:12, weight:0, duration:30, calories:210, mood:'😊 Good', date: new Date(Date.now()-2*86400000).toISOString().split('T')[0], youtubeLink:'', notes:'', createdAt: new Date().toISOString() },
      { id:'sample3', name:'Running', type:'Cardio', bodyPart:'Cardio', sets:1, reps:1, weight:0, duration:30, calories:380, mood:'😊 Good', date: new Date(Date.now()-3*86400000).toISOString().split('T')[0], youtubeLink:'', notes:'5km steady pace', createdAt: new Date().toISOString() },
      { id:'sample4', name:'Barbell Back Squat', type:'Strength', bodyPart:'Legs', sets:5, reps:5, weight:100, duration:50, calories:420, mood:'💪 Crushed it', date: new Date(Date.now()-4*86400000).toISOString().split('T')[0], youtubeLink:'https://www.youtube.com/watch?v=ultWZbUMPL8', notes:'Squat day!', createdAt: new Date().toISOString() },
      { id:'sample5', name:'Overhead Press', type:'Strength', bodyPart:'Shoulders', sets:4, reps:8, weight:60, duration:35, calories:260, mood:'😐 Average', date: new Date(Date.now()-5*86400000).toISOString().split('T')[0], youtubeLink:'', notes:'', createdAt: new Date().toISOString() },
      { id:'sample6', name:'Burpees', type:'HIIT', bodyPart:'Full Body', sets:5, reps:15, weight:0, duration:20, calories:300, mood:'😓 Tough day', date: new Date(Date.now()-6*86400000).toISOString().split('T')[0], youtubeLink:'', notes:'Brutal but worth it', createdAt: new Date().toISOString() },
    ];
    saveWorkouts(sampleData);
    renderWorkoutLog();
    updateDashboard();
    updateHeroStats();
    updateFooterStats();
    updateReports();
  }
});
