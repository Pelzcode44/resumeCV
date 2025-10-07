declare module 'html2pdf.js' {
  interface Html2PdfOptions {
    margin?: number | [number, number, number, number];
    filename?: string;
    image?: { type?: string; quality?: number };
    html2canvas?: object;
    jsPDF?: object;
    pagebreak?: object;
  }

  function html2pdf(): html2pdf;
  function html2pdf(element: HTMLElement | string, options?: Html2PdfOptions): html2pdf;

  namespace html2pdf {
    function from(element: HTMLElement | string): html2pdf;
    function set(options: Html2PdfOptions): html2pdf;
    function save(): Promise<void>;
    function output(type: string, options?: object): Promise<any>;
    function outputPdf(type: string, options?: object): Promise<any>;
  }

  export = html2pdf;
}