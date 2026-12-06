/**
 * Trigger immediate download of Rahul Rajput's official resume PDF
 */
export function downloadResume() {
  const link = document.createElement('a');
  link.href = '/Rahul_Rajput_Resume.pdf';
  link.download = 'Rahul_Rajput_Flutter_Developer_Resume.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

