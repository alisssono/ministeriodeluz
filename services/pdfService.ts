import { jsPDF } from "jspdf";
import { GeneratedService } from "../types";

export const generatePDF = (service: GeneratedService, authorName: string) => {
  const doc = new jsPDF();
  
  // Constants
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  // Color Palette - Executive/Pastoral
  const primaryColor: [number, number, number] = [28, 36, 52]; // Dark Slate
  const accentColor: [number, number, number] = [202, 138, 4]; // Gold/Ochre
  const subtleColor: [number, number, number] = [100, 116, 139]; // Slate 500
  
  // Layout constraints
  const headerHeight = 40;
  const footerHeight = 20;
  const contentStart = headerHeight + 10;
  const contentEnd = pageHeight - footerHeight - 10;
  
  let yPos = contentStart;

  // --- Helpers ---

  // Draws the Professional Logo (Vector Flame/Book abstract)
  const drawLogo = (x: number, y: number, size: number) => {
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    // Base shape
    doc.roundedRect(x, y, size, size, 2, 2, 'F');
    // Inner styling (Abstract flame/cross)
    doc.setFillColor(255, 255, 255);
    doc.triangle(x + size/2, y + 4, x + 4, y + size - 4, x + size - 4, y + size - 4, 'F');
  };

  // Draws the Brand Header
  const drawHeader = () => {
    // Top Bar line
    doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setLineWidth(1.5);
    doc.line(margin, 10, pageWidth - margin, 10);

    // Logo
    drawLogo(margin, 15, 12);

    // Main Organization Name (Updated for Evangelical context)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text("MINISTÉRIO DE CULTO & ENSINO", margin + 16, 21);

    // Subtitle
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(subtleColor[0], subtleColor[1], subtleColor[2]);
    doc.text("PLANEJAMENTO PASTORAL OFICIAL", margin + 16, 26);

    // Date/Ref
    const today = new Date().toLocaleDateString('pt-BR');
    doc.setFontSize(9);
    doc.text(`DATA: ${today}`, pageWidth - margin, 21, { align: 'right' });
    doc.text(`MINISTRANTE: ${authorName.toUpperCase()}`, pageWidth - margin, 26, { align: 'right' });
    
    // Bottom Header Divider
    doc.setDrawColor(226, 232, 240); // very light grey
    doc.setLineWidth(0.5);
    doc.line(margin, 35, pageWidth - margin, 35);
  };

  // Draws the Footer
  const drawFooter = (pageNumber: number, totalPages: number) => {
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - footerHeight, pageWidth - margin, pageHeight - footerHeight);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(subtleColor[0], subtleColor[1], subtleColor[2]);
    doc.text("Material para uso interno da igreja. Preparado para edificação do corpo de Cristo.", margin, pageHeight - 8);
    
    doc.setFont("helvetica", "bold");
    doc.text(`${pageNumber} / ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  };

  const checkPageBreak = (heightNeeded: number) => {
    if (yPos + heightNeeded > contentEnd) {
      doc.addPage();
      yPos = contentStart;
      return true;
    }
    return false;
  };

  const addText = (text: string, fontSize: number, fontStyle: string = "normal", color = primaryColor, indent: number = 0, maxWidth?: number) => {
    doc.setFont("helvetica", fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    
    const width = maxWidth || (contentWidth - indent);
    const lines = doc.splitTextToSize(text, width);
    const blockHeight = (lines.length * fontSize * 0.4) + 3;

    checkPageBreak(blockHeight);

    doc.text(lines, margin + indent, yPos);
    yPos += blockHeight;
    return blockHeight;
  };

  const addSectionTitle = (title: string) => {
    checkPageBreak(15);
    yPos += 5;
    
    doc.setFillColor(241, 245, 249); // Slate 100 background for title
    doc.rect(margin, yPos - 5, contentWidth, 10, 'F');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(title.toUpperCase(), margin + 2, yPos + 1.5);
    
    yPos += 10;
  };

  // --- CONTENT GENERATION ---

  // 1. Service Header (Theme)
  doc.setFont("times", "bold");
  doc.setFontSize(24);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  const themeLines = doc.splitTextToSize(service.theme.toUpperCase(), contentWidth);
  doc.text(themeLines, margin, yPos);
  yPos += (themeLines.length * 10) + 5;

  // Scripture Box
  doc.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.setLineWidth(1);
  doc.line(margin, yPos, margin, yPos + 15); // Accent vertical line
  
  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  doc.setTextColor(60, 60, 60);
  const scriptureText = `"${service.mainScripture}"`;
  const scriptureLines = doc.splitTextToSize(scriptureText, contentWidth - 5);
  doc.text(scriptureLines, margin + 4, yPos + 5);
  yPos += (scriptureLines.length * 5) + 15;

  // 2. Overview Grid (Objective, Visuals)
  checkPageBreak(30);
  const colWidth = (contentWidth / 2) - 5;
  const startY = yPos;
  
  // Left Col
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(subtleColor[0], subtleColor[1], subtleColor[2]);
  doc.text("OBJETIVO ESPIRITUAL:", margin, yPos);
  yPos += 5;
  addText(service.mainObjective, 10, "normal", primaryColor, 0, colWidth);
  
  // Right Col
  const leftColH = yPos - startY;
  yPos = startY;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(subtleColor[0], subtleColor[1], subtleColor[2]);
  doc.text("ATMOSFERA / VISUAL:", margin + colWidth + 10, yPos);
  yPos += 5;
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  const visualLines = doc.splitTextToSize(service.visualAids || "N/A", colWidth);
  doc.text(visualLines, margin + colWidth + 10, yPos);
  
  const rightColH = (visualLines.length * 5) + 5;
  yPos = startY + Math.max(leftColH, rightColH) + 10;

  // 3. Order of Service (Formerly Liturgy)
  addSectionTitle("ORDEM DO CULTO");
  
  service.liturgy.forEach((item) => {
    checkPageBreak(15);
    
    // Time Column
    doc.setFont("courier", "bold");
    doc.setFontSize(10);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(item.time, margin, yPos);
    
    // Content Column
    doc.setFont("helvetica", "bold");
    doc.text(item.title, margin + 30, yPos);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(60, 60, 60);
    const descLines = doc.splitTextToSize(item.description, contentWidth - 30);
    doc.text(descLines, margin + 30, yPos + 5);
    
    yPos += (descLines.length * 5) + 8;
  });
  
  yPos += 5;

  // 4. Sermon (Deep Dive)
  addSectionTitle("ESBOÇO DA PREGAÇÃO");
  
  // Title
  addText(service.sermon.title, 14, "bold", primaryColor);
  yPos += 2;

  // Context Box (New feature)
  checkPageBreak(25);
  doc.setFillColor(255, 251, 235); // Light Amber/Yellow bg
  doc.rect(margin, yPos, contentWidth, 6, 'F'); 
  const ctxLabel = "CONTEXTO BÍBLICO E TEOLÓGICO:";
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text(ctxLabel, margin + 3, yPos + 4);
  
  const contextLines = doc.splitTextToSize(service.sermon.theologicalContext, contentWidth - 6);
  const contextBlockH = (contextLines.length * 4) + 8;
  // Redraw rect with correct height
  doc.rect(margin, yPos, contentWidth, contextBlockH, 'F');
  doc.text(ctxLabel, margin + 3, yPos + 4); // Redraw text on top
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(60, 50, 20); // Darker amber text
  doc.text(contextLines, margin + 3, yPos + 9);
  yPos += contextBlockH + 6;

  // Intro
  addText("INTRODUÇÃO", 10, "bold", subtleColor);
  addText(service.sermon.intro, 11, "normal", primaryColor);
  yPos += 5;

  // Points
  service.sermon.points.forEach((point, i) => {
    checkPageBreak(40);
    
    // Point Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(`${i + 1}. ${point.title}`, margin, yPos);
    yPos += 6;
    
    // Scripture Ref for Point
    if (point.scriptureReference) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(10);
        doc.setTextColor(subtleColor[0], subtleColor[1], subtleColor[2]);
        doc.text(`Ref: ${point.scriptureReference}`, margin, yPos);
        yPos += 5;
    }

    // Content
    addText(point.content, 11, "normal", [50, 50, 50]);
    yPos += 4;
  });

  // Conclusion
  checkPageBreak(20);
  addText("CONCLUSÃO E APELO", 10, "bold", subtleColor);
  addText(service.sermon.conclusion, 11, "normal", primaryColor);
  yPos += 8;

  // 5. Ministry Time
  addSectionTitle("MOMENTO DE MINISTRAÇÃO (ALTAR)");
  addText(service.ministryTime, 11, "normal", primaryColor);
  yPos += 5;

  // 6. Extras (Split columns again for density)
  checkPageBreak(50);
  const yExtras = yPos;
  
  // Louvores
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("SUGESTÃO DE LOUVORES", margin, yPos);
  yPos += 5;
  service.songSuggestions.forEach(song => {
      addText(`• ${song}`, 10, "normal", primaryColor, 0, colWidth);
  });
  
  const yEndLeft = yPos;
  yPos = yExtras;
  
  // Avisos
  doc.setFont("helvetica", "bold");
  doc.text("AVISOS E OFERTAS", margin + colWidth + 10, yPos);
  yPos += 5;
  addText(service.offeringAndNotices, 10, "normal", primaryColor, colWidth + 10, colWidth);

  // --- POST PROCESSING ---
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    drawHeader();
    drawFooter(i, totalPages);
  }

  // Save
  doc.save(`culto-${service.theme.replace(/\s+/g, '-').toLowerCase()}.pdf`);
};