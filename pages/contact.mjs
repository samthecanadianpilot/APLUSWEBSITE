export default {
    slug: 'contact',
    title: 'Contact | Fast Response Electrician in Calgary',
    description: 'Contact A+ Electrical Services for urgent electrical repairs, EV charger installs, and troubleshooting. Call (587) 229-5064 for fast response.',
    content: `
    <section class="page-header">
        <div class="container">
            <h1 class="text-gold">Contact Us</h1>
            <p>Fast response across Calgary. Reach out for a quote, troubleshooting request, or emergency electrical repairs.</p>
        </div>
    </section>

    <section class="section">
        <div class="container contact-grid">
            <div class="contact-info-card">
                <h3>Get In Touch</h3>
                <p style="font-size: 18px; opacity: 0.9;">We try to respond to all inquiries within a few hours. For fastest service, please call us directly.</p>
                
                <ul class="contact-detail-list">
                    <li>
                        <i data-lucide="phone"></i>
                        <div>
                            <strong>Phone / Urgent Services</strong><br>
                            <a href="tel:5872295064" class="text-white">(587) 229-5064</a>
                        </div>
                    </li>
                    <li>
                        <i data-lucide="mail"></i>
                        <div>
                            <strong>Email Inquiries</strong><br>
                            <a href="mailto:info@apluselectricalservices.ca" class="text-white">info@apluselectricalservices.ca</a>
                        </div>
                    </li>
                    <li>
                        <i data-lucide="map-pin"></i>
                        <div>
                            <strong>Business Location</strong><br>
                            <span>620 Evansborough Way NW,<br>Calgary, AB</span>
                        </div>
                    </li>
                    <li>
                        <i data-lucide="clock"></i>
                        <div>
                            <strong>Service Hours</strong><br>
                            <span>Mon-Fri: 8:00 AM - 6:00 PM<br>Emergency response available.</span>
                        </div>
                    </li>
                </ul>
            </div>
            
            <div class="contact-form">
                <h3 style="font-size: 28px; margin-bottom: 24px;">Request a Quote</h3>
                <form action="#" method="POST">
                    <div class="form-group">
                        <label>Your Name</label>
                        <input type="text" class="form-control" placeholder="John Doe" required>
                    </div>
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="tel" class="form-control" placeholder="(403) 555-0199" required>
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" class="form-control" placeholder="john@example.com">
                    </div>
                    <div class="form-group">
                        <label>Service Needed</label>
                        <select class="form-control">
                            <option>Electrical Troubleshooting</option>
                            <option>EV Charger Installation</option>
                            <option>Dryer Plug / Receptacle</option>
                            <option>Panel Inspection</option>
                            <option>General Repair</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Describe the issue or project</label>
                        <textarea class="form-control" placeholder="Please provide details about your electrical needs..."></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary btn-full btn-lg">Send Request</button>
                </form>
            </div>
        </div>
    </section>
    
    <section class="section" style="background: var(--light-gray);">
        <div class="container">
            <div class="google-map-embed-wrapper">
                <div class="map-container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d161242.0673410523!2d-114.28315181165681!3d51.18956889988457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5371661db2329381%3A0x6bba3bcff4d7202c!2s620%20Evansborough%20Way%20NW%2C%20Calgary%2C%20AB%20T3P%200M2%2C%20Canada!5e0!3m2!1sen!2sus!4v1714150820612!5m2!1sen!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div class="map-business-info">
                    <div class="map-business-details">
                        <h3>A+ Electrical Services Inc.</h3>
                        <p><i data-lucide="map-pin"></i> 620 Evansborough Way NW, Calgary, AB T3P 0M2</p>
                        <p><i data-lucide="phone"></i> (587) 229-5064</p>
                    </div>
                    <div class="map-actions">
                        <a href="https://maps.google.com/?q=620+Evansborough+Way+NW,+Calgary,+AB" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light"><i data-lucide="map"></i> Get Directions</a>
                        <a href="tel:5872295064" class="btn btn-primary"><i data-lucide="phone"></i> Call Now</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `
};
