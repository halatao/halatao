// Nastavení stránky /hlaseni-vad/.

export const defectReportConfig = {
  // Hlášení jdou do stejného Formspree formuláře jako poptávky a liší se
  // předmětem a polem typ=hlaseni-vady. Pro samostatnou evidenci stačí ve
  // Formspree založit nový formulář a vyměnit ID tady.
  endpoint: "https://formspree.io/f/maqdndyk",

  // Automatické potvrzení odesílateli posílá Formspree jen s pluginem
  // Autoresponse (tarif Professional a vyšší). Zapněte ho ve Formspree a pak
  // přepněte na true. Do té doby stránka e-mailové potvrzení neslibuje.
  emailConfirmation: false,
};
