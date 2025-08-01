import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const generateInvoicePDF = async (booking) => {
  try {
    // Create invoice HTML content with standard hex colors
    const invoiceHTML = `
      <div id="invoice-content" style="
        font-family: Arial, sans-serif;
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
        background: #ffffff;
        color: #333333;
      ">
        <!-- Header -->
        <div style="
          text-align: center;
          border-bottom: 2px solid #f97316;
          padding-bottom: 20px;
          margin-bottom: 30px;
        ">
          <h1 style="color: #f97316; margin: 0;">Car Doctor Pro</h1>
          <p style="margin: 5px 0; color: #666666;">Professional Automotive Services</p>
          <p style="margin: 5px 0; color: #666666;">Dhaka, Bangladesh</p>
          <p style="margin: 5px 0; color: #666666;">Phone: +880 1712-345678</p>
        </div>

        <!-- Invoice Details -->
        <div style="display: flex; justify-content: space-between; margin-bottom: 30px;">
          <div>
            <h3 style="color: #333333; margin-bottom: 10px;">Invoice To:</h3>
            <p style="margin: 5px 0;"><strong>${booking.customerInfo?.firstName} ${booking.customerInfo?.lastName}</strong></p>
            <p style="margin: 5px 0;">${booking.customerInfo?.email}</p>
            <p style="margin: 5px 0;">${booking.customerInfo?.phone}</p>
            <p style="margin: 5px 0;">${booking.customerInfo?.address?.street}</p>
            <p style="margin: 5px 0;">${booking.customerInfo?.address?.city}, ${booking.customerInfo?.address?.state} ${booking.customerInfo?.address?.zipCode}</p>
          </div>
          <div style="text-align: right;">
            <h3 style="color: #333333; margin-bottom: 10px;">Invoice Details:</h3>
            <p style="margin: 5px 0;"><strong>Invoice #:</strong> ${booking._id}</p>
            <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(booking.createdAt).toLocaleDateString()}</p>
            <p style="margin: 5px 0;"><strong>Due Date:</strong> ${new Date(booking.bookingInfo?.preferredDate).toLocaleDateString()}</p>
            <p style="margin: 5px 0;"><strong>Status:</strong> ${booking.status.toUpperCase()}</p>
          </div>
        </div>

        <!-- Service Details -->
        <div style="margin-bottom: 30px;">
          <h3 style="color: #333333; margin-bottom: 15px;">Service Details:</h3>
          <div style="
            border: 1px solid #dddddd;
            border-radius: 5px;
            padding: 15px;
            background: #f9f9f9;
          ">
            <h4 style="margin: 0 0 10px 0; color: #f97316;">${booking.serviceInfo?.serviceTitle}</h4>
            <p style="margin: 5px 0; color: #666666;">${booking.serviceInfo?.serviceDescription || 'Professional automotive service and maintenance'}</p>
            ${booking.bookingInfo?.additionalNotes ? `<p style="margin: 5px 0; color: #666666;"><strong>Notes:</strong> ${booking.bookingInfo.additionalNotes}</p>` : ''}
          </div>
        </div>

        <!-- Payment Details -->
        <div style="margin-bottom: 30px;">
          <h3 style="color: #333333; margin-bottom: 15px;">Payment Details:</h3>
          <div style="
            border: 1px solid #dddddd;
            border-radius: 5px;
            padding: 15px;
            background: #f9f9f9;
          ">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span>Service Price:</span>
              <span>৳${booking.serviceInfo?.servicePrice}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span>Tax (8%):</span>
              <span>৳${((booking.serviceInfo?.servicePrice * 0.08) || 0).toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; border-top: 2px solid #f97316; padding-top: 10px;">
              <span>Total Amount:</span>
              <span>৳${booking.serviceInfo?.totalAmount}</span>
            </div>
            <div style="margin-top: 15px;">
              <p style="margin: 5px 0;"><strong>Payment Method:</strong> ${booking.bookingInfo?.paymentMethod?.toUpperCase()}</p>
            </div>
          </div>
        </div>

        <!-- Terms and Conditions -->
        <div style="margin-bottom: 30px;">
          <h3 style="color: #333333; margin-bottom: 15px;">Terms & Conditions:</h3>
          <ul style="color: #666666; line-height: 1.6;">
            <li>Payment is due upon receipt of this invoice</li>
            <li>Service will be performed on the preferred date mentioned</li>
            <li>We provide 30-day warranty on all services</li>
            <li>Cancellation must be made 24 hours before the appointment</li>
            <li>For any queries, please contact our support team</li>
          </ul>
        </div>

        <!-- Footer -->
        <div style="
          text-align: center;
          border-top: 2px solid #f97316;
          padding-top: 20px;
          margin-top: 30px;
          color: #666666;
        ">
          <p style="margin: 5px 0;">Thank you for choosing Car Doctor Pro!</p>
          <p style="margin: 5px 0;">For support: support@cardoctorpro.com</p>
          <p style="margin: 5px 0;">Website: www.cardoctorpro.com</p>
        </div>
      </div>
    `;

    // Create a temporary div to render the invoice
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = invoiceHTML;
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    tempDiv.style.top = '0';
    document.body.appendChild(tempDiv);

    // Convert HTML to canvas with better options
    const canvas = await html2canvas(tempDiv.querySelector('#invoice-content'), {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: 800,
      height: undefined
    });

    // Remove temporary div
    document.body.removeChild(tempDiv);

    // Convert canvas to PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    // Generate filename
    const fileName = `invoice_${booking._id}_${new Date().getTime()}.pdf`;

    // Download the PDF
    pdf.save(fileName);

    return { success: true, fileName };

  } catch (error) {
    console.error('Error generating invoice:', error);
    throw new Error('Failed to generate invoice PDF');
  }
}; 