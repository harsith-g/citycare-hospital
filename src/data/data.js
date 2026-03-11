export const doctors = [
  {
    id: 1,
    name: "Dr. Rajesh Sharma",
    specialization: "Cardiologist",
    experience: "18 Years",
    qualification: "MD, DM (Cardiology) - AIIMS Delhi",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Dr. Priya Nair",
    specialization: "Neurologist",
    experience: "14 Years",
    qualification: "MD, DM (Neurology) - PGI Chandigarh",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Dr. Arun Mehta",
    specialization: "Orthopedic Surgeon",
    experience: "20 Years",
    qualification: "MS (Ortho), MCh - Mumbai University",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Dr. Sunita Patel",
    specialization: "Pediatrician",
    experience: "12 Years",
    qualification: "MD (Pediatrics) - KEM Hospital",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Dr. Vikram Reddy",
    specialization: "General Surgeon",
    experience: "16 Years",
    qualification: "MS (Surgery), FRCS - Edinburgh",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face",
    rating: 4.8,
  },
  {
    id: 6,
    name: "Dr. Meera Krishnan",
    specialization: "Dermatologist",
    experience: "10 Years",
    qualification: "MD (Dermatology) - Madras Medical College",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=400&fit=crop&crop=face",
    rating: 4.9,
  },
];

export const departments = [
  { icon: "❤️", name: "Cardiology", desc: "Comprehensive heart care with advanced cardiac imaging and interventional procedures.", color: "from-red-50 to-pink-50", accent: "bg-red-100 text-red-600" },
  { icon: "🧠", name: "Neurology", desc: "Expert diagnosis and treatment of brain, spine, and nervous system disorders.", color: "from-purple-50 to-indigo-50", accent: "bg-purple-100 text-purple-600" },
  { icon: "🦴", name: "Orthopedics", desc: "Advanced bone, joint, and muscle care with minimally invasive surgical techniques.", color: "from-blue-50 to-cyan-50", accent: "bg-blue-100 text-blue-600" },
  { icon: "👶", name: "Pediatrics", desc: "Compassionate child healthcare from newborns to adolescents with specialist support.", color: "from-yellow-50 to-orange-50", accent: "bg-yellow-100 text-yellow-600" },
  { icon: "🔬", name: "Dermatology", desc: "Skin, hair, and nail treatments using latest diagnostic and therapeutic technologies.", color: "from-green-50 to-teal-50", accent: "bg-green-100 text-green-600" },
  { icon: "💊", name: "General Medicine", desc: "Primary healthcare for adults managing chronic and acute medical conditions.", color: "from-teal-50 to-cyan-50", accent: "bg-teal-100 text-teal-600" },
  { icon: "📡", name: "Radiology", desc: "High-definition MRI, CT, PET scans and digital X-rays for precise diagnosis.", color: "from-gray-50 to-slate-50", accent: "bg-gray-100 text-gray-600" },
  { icon: "🚨", name: "Emergency", desc: "Round-the-clock emergency care with trauma specialists and life-support systems.", color: "from-red-50 to-rose-50", accent: "bg-red-100 text-red-700" },
];

export const services = [
  { icon: "🚑", name: "24/7 Emergency", desc: "Immediate trauma and emergency response." },
  { icon: "🏥", name: "ICU Care", desc: "State-of-the-art intensive care units." },
  { icon: "🔬", name: "Diagnostic Lab", desc: "1000+ diagnostic tests with rapid results." },
  { icon: "💊", name: "Pharmacy", desc: "In-house pharmacy with all prescriptions." },
  { icon: "🚐", name: "Ambulance", desc: "Advanced life support ambulances 24/7." },
  { icon: "🔪", name: "Surgery", desc: "Minimally invasive and robotic surgeries." },
  { icon: "❤️‍🩺", name: "Health Checkups", desc: "Comprehensive preventive health packages." },
];

export const facilities = [
  { icon: "🏥", name: "50-Bed ICU", desc: "Level-III intensive care with 1:1 nurse ratio" },
  { icon: "🔬", name: "Digital Lab", desc: "ISO-certified lab with 24-hour turnaround" },
  { icon: "🚁", name: "Operation Theatres", desc: "12 modular OTs with laminar airflow" },
  { icon: "🚑", name: "Fleet Ambulances", desc: "10 ALS ambulances with GPS tracking" },
  { icon: "🛏️", name: "Private Rooms", desc: "200+ luxurious private patient suites" },
  { icon: "💊", name: "24/7 Pharmacy", desc: "In-house pharmacy open round the clock" },
];

export const testimonials = [
  {
    name: "Anita Desai",
    role: "Cardiac Patient",
    text: "After my bypass surgery at CityCare, I am back to full health. The cardiologists and nursing staff were phenomenal. The recovery was smooth thanks to their exceptional post-operative care. I will forever be grateful.",
    rating: 5,
    avatar: "A",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Ramesh Kumar",
    role: "Orthopedic Patient",
    text: "Dr. Arun performed my knee replacement and the result is outstanding. I can now walk and climb stairs without pain. The hospital facilities, cleanliness, and staff professionalism are absolutely world-class.",
    rating: 5,
    avatar: "R",
    color: "from-teal-500 to-green-500",
  },
  {
    name: "Lalitha Moorthy",
    role: "Parent (Pediatric Patient)",
    text: "My 4-year-old was treated for a severe infection. Dr. Sunita and her team were incredibly gentle and caring. They kept us informed at every step. I cannot thank the hospital enough for saving my child's life.",
    rating: 5,
    avatar: "L",
    color: "from-purple-500 to-pink-500",
  },
];

export const blogs = [
  {
    title: "10 Heart-Healthy Habits to Adopt This Year",
    category: "Cardiology",
    date: "March 5, 2025",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&h=400&fit=crop",
    excerpt: "Your heart works tirelessly every second of your life. Learn science-backed strategies to keep it strong and healthy well into your senior years.",
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Why Annual Health Checkups Save Lives",
    category: "Preventive Care",
    date: "February 18, 2025",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    excerpt: "Early detection is the single most powerful tool against serious illness. Discover what screenings you need at every age and how they work.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "A Complete Guide to a Healthier Lifestyle",
    category: "Wellness",
    date: "January 30, 2025",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    excerpt: "Small, consistent changes in diet, exercise, and mental wellbeing compound into massive improvements in quality of life. Here's your roadmap.",
    color: "bg-green-100 text-green-600",
  },
];

export const stats = [
  { value: "25+", label: "Years of Excellence" },
  { value: "150+", label: "Expert Doctors" },
  { value: "50K+", label: "Patients Treated" },
  { value: "98%", label: "Patient Satisfaction" },
];

export const chatResponses = {
  "doctor available": "Yes, our doctors are available today! You can book an appointment online above or call us at +91-8000000000.",
  "book appointment": "To book an appointment, please fill the appointment form in the Appointments section above, or call us directly at +91-8000000000.",
  "appointment": "You can book an appointment by scrolling to the 'Book Appointment' section or calling +91-8000000000. We're available 24/7!",
  "tablet": "Please consult one of our specialist doctors before taking any medication. Our in-house pharmacy provides all doctor-prescribed medicines.",
  "medicine": "We recommend consulting our doctors before any medication. Our pharmacy is open 24/7 for doctor-prescribed medicines.",
  "hospital": "CityCare Multispeciality Hospital has 25+ years of excellence in healthcare. We have 150+ expert doctors, state-of-the-art facilities, and have treated over 50,000 patients.",
  "emergency": "Our emergency department is open 24/7! Call immediately: +91-8000000000 or visit us at 12 Health Avenue, Medical District.",
  "timing": "Our OPD is open Monday–Saturday, 8 AM to 8 PM. Emergency services run 24/7 every day of the year.",
  "departments": "We offer Cardiology, Neurology, Orthopedics, Pediatrics, Dermatology, General Medicine, Radiology, and Emergency care.",
  "fees": "Consultation fees vary by specialist. General medicine starts at ₹500. Please call +91-8000000000 for specific department charges.",
  "address": "We are located at 12 Health Avenue, Medical District, Mumbai - 400001. Easily accessible by metro and bus.",
  "default": "Thank you for reaching out to CityCare Hospital! For immediate assistance, please call +91-8000000000. I can help you with: appointments, doctor availability, departments, emergency info, timings, or general hospital queries.",
};
