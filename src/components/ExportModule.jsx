import React from 'react';
import { Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const ExportModule = () => {
    const handleDownload = async () => {
        const report = document.getElementById('main-report');

        const canvas = await html2canvas(report, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#050505',
            windowWidth: 1200,
            scrollY: -window.scrollY,
            ignoreElements: (el) => {
                return el.classList.contains('interactive-bg') ||
                    el.tagName === 'NAV';
            }
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgHeight = (canvas.height * pdfWidth) / canvas.width;

        const totalPages = Math.min(Math.ceil(imgHeight / pdfHeight), 2);

        for (let i = 0; i < totalPages; i++) {
            if (i > 0) pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, -(i * pdfHeight), pdfWidth, imgHeight);
        }

        pdf.save('investorcore-report.pdf');
    };

    return (
        <button onClick={handleDownload} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            backgroundColor: 'transparent', border: '1px solid #D4AF37',
            color: '#D4AF37', padding: '10px 24px', borderRadius: '14px', cursor: 'pointer'
        }}>
            <Download size={18} /> Download Analysis Report
        </button>
    );
};

export default ExportModule;