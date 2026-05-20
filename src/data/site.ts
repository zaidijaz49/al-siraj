import education from "@/assets/education.jpg";
import healthcare from "@/assets/healthcare.jpg";
import community from "@/assets/community.jpg";

export const stats = [
  { value: 355, suffix: "+", label: "Primary Students" },
  { value: 200, suffix: "+", label: "Secondary Students" },
  { value: 90, suffix: "+", label: "College Students" },
  { value: 1000, suffix: "+", label: "Healthcare Beneficiaries" },
];

export const programs = [
  {
    category: "Educational Excellence",
    image: education,
    items: ["Al-Fatima Grammar School", "Al-Fatima Grammar Secondary School", "Bakhtawar Girls College"],
    description: "Quality, affordable schooling from primary through college, with a 100% board pass rate.",
  },
  {
    category: "Healthcare & Welfare",
    image: healthcare,
    items: ["Fatima-Tu-Zahra Dispensary", "Basheera & Sughara Welfare Program"],
    description: "Free clinics and welfare support for underserved families across our communities.",
  },
  {
    category: "Community Development",
    image: community,
    items: ["Al-Fatima Girls Hostel", "Vocational & IT Training", "Institutional Assistance"],
    description: "Safe housing, livelihood skills, and partnerships that uplift entire neighborhoods.",
  },
];

export const impactMetrics = [
  { value: 60.53, prefix: "Rs. ", suffix: "M", decimals: 2, label: "Total Income" },
  { value: 45.53, prefix: "Rs. ", suffix: "M", decimals: 2, label: "Program Allocation" },
  { value: 40, suffix: "", label: "Institutions Supported" },
  { value: 350, suffix: "", label: "Welfare Cases" },
  { value: 100, suffix: "%", label: "Board Pass Rate" },
  { value: 5.16, suffix: "%", decimals: 2, label: "Admin Expense Ratio" },
];

export const team = [
  { name: "Mr. Muhammad Rafique", role: "Chairman" },
  { name: "Mr. Waleed Khawar Ahmed", role: "President" },
  { name: "Ms. Snober Rafique", role: "Vice-President" },
  { name: "Mr. Ali Saeed", role: "Finance Secretary" },
  { name: "Mr. Ghufran Ali Khan", role: "Secretary" },
  { name: "Mr. Gohar Aziz", role: "Member" },
  { name: "Mr. Nauman Khalid", role: "Member" },
];

export const testimonials = [
  { quote: "Al-Siraj didn't just give me a scholarship — they gave me a future. I'm the first in my family to attend college.", name: "Ayesha M.", role: "Student, Bakhtawar Girls College" },
  { quote: "The dispensary saved my daughter's life when we had nowhere else to turn. May Allah reward this foundation.", name: "Bilal R.", role: "Parent, Lahore" },
  { quote: "Watching the girls hostel grow over the years has been a blessing. This is what real community looks like.", name: "Dr. Saima K.", role: "Community Member" },
  { quote: "Transparent, accountable, and genuinely impactful. Al-Siraj sets the standard for ethical philanthropy.", name: "Hassan A.", role: "Long-time Donor" },
];
