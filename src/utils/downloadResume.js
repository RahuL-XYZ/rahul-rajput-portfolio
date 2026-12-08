export const resumePdfUrl = `${import.meta.env.BASE_URL}Rahul_Rajput_Resume.pdf`;

export function downloadResume() {
  const link = document.createElement('a');
  link.href = resumePdfUrl;
  link.download = 'Rahul_Rajput_Flutter_Developer_Resume.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadTextResume() {
  const text = `RAHUL RAJPUT — Flutter Developer
Korba, Chhattisgarh | rahul77478@gmail.com | +91 7000036929
LinkedIn: https://www.linkedin.com/in/rahul-rajput-155616188

PROFESSIONAL SUMMARY
Flutter Developer with 3.8+ years of production experience building and shipping cross-platform mobile apps for iOS and Android. Delivered 9 apps on Google Play Store and 8 on Apple App Store with clean architecture, Riverpod, and Firebase.

EXPERIENCE
- Codiant (A YASH Technologies Company) — Associate Software Engineer (Apr 2023 – Jun 2026)
  Baurow, CalCounts Pro, HireGroww, Fitterloop, Glowpeer
- Imaginar Technologies — Associate Software Engineer (May 2022 – Nov 2022)
  FoodIngram App

EDUCATION
- MBA: RKDF University, Bhopal (2020-2022)
- B.E. in Computer Science: SISTec, Bhopal (2016-2020)`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Rahul_Rajput_Resume.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

