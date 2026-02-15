import React, { useState } from 'react';
import { CheckCircle, FileText, MessageSquare, BookOpen, TrendingUp, Shield, Zap, Send } from 'lucide-react';

export default function AuthenticScore() {
  const [formStep, setFormStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    contentType: '',
    volume: '',
    industryVertical: '',
    timeline: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormStep(1);
      setFormData({
        fullName: '',
        email: '',
        company: '',
        contentType: '',
        volume: '',
        industryVertical: '',
        timeline: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen text-white" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-slate-900" style={{ background: 'linear-gradient(to bottom right, #fbbf24, #d97706)' }}>A</div>
            <span className="text-xl font-bold">AuthenticScore</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#methodology" className="hover:text-amber-400">Methodology</a>
            <a href="#content" className="hover:text-amber-400">Content</a>
            <a href="#pricing" className="hover:text-amber-400">Pricing</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-amber-500/20 border border-amber-500/40 rounded-full">
            <span className="text-amber-400 text-sm font-medium">Verify. Authenticate. Build Trust.</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Know Your Content Is <span className="text-amber-400">Authentically Human</span>
          </h1>
          
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            AuthenticScore provides definitive human verification through forensic analysis, proof-of-process verification, and expert review.
          </p>
          
          <button onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition">
            Get Verified Today
          </button>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 px-4 border-t border-amber-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <Shield className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-lg font-bold mb-2">Forensic Verification</h3>
              <p className="text-slate-400 text-sm">200+ linguistic markers and chain-of-custody documentation.</p>
            </div>
            <div className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <Zap className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-lg font-bold mb-2">Institutional Grade</h3>
              <p className="text-slate-400 text-sm">Results admissible in legal and academic settings. <0.3% false positives.</p>
            </div>
            <div className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <TrendingUp className="w-8 h-8 text-amber-400 mb-4" />
              <h3 className="text-lg font-bold mb-2">Process Proven</h3>
              <p className="text-slate-400 text-sm">Proof-of-process establishes definitive authorship trail.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="py-20 px-4 border-t border-amber-500/20 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Our 6-Layer Methodology</h2>
          
          <div className="mb-12 p-6 bg-slate-900/50 border border-amber-500/30 rounded-lg">
            <p className="text-sm text-slate-300"><span className="font-bold text-amber-400">Backed by peer-reviewed research:</span> MIT's LLM Detection Survey, RoBERTa achieving 96.1% accuracy (Nature Scientific Reports), and Kujur's 200+ linguistic marker analysis.</p>
          </div>
          
          <div className="space-y-4">
            {[
              { num: '1', title: 'Linguistic Fingerprinting', desc: '200+ writing patterns (perplexity, burstiness, lexical density)' },
              { num: '2', title: 'Behavioral Markers', desc: 'Emotional authenticity, contextual knowledge, personal anecdotes' },
              { num: '3', title: 'Cognitive Coherence', desc: 'Genuine human reasoning vs. token-by-token prediction' },
              { num: '4', title: 'Proof-of-Process Verification', desc: 'Chain of custody for content provenance (Federal Rule 901)' },
              { num: '5', title: 'Human Expert Review', desc: 'Specialized linguists validate findings' },
              { num: '6', title: 'Forensic Pattern Library', desc: 'ML on 10M+ verified samples, trained on all major LLMs' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4 border border-amber-500/20 rounded-lg bg-slate-900/50">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-slate-900 flex-shrink-0" style={{ background: 'linear-gradient(to bottom right, #fbbf24, #d97706)' }}>
                  {item.num}
                </div>
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 px-4 border-t border-amber-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why AuthenticScore Wins</h2>
          
          <div className="overflow-x-auto rounded-lg border border-amber-500/20 bg-slate-900/50">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-amber-500/20 bg-slate-800">
                  <th className="text-left py-3 px-4 font-bold text-amber-400">Feature</th>
                  <th className="text-center py-3 px-4 font-bold">AuthenticScore</th>
                  <th className="text-center py-3 px-4 font-bold text-slate-400">AI Detectors</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-amber-500/20">
                  <td className="py-3 px-4 font-semibold">Proof-of-Process</td>
                  <td className="text-center text-amber-400">✓</td>
                  <td className="text-center text-slate-500">✗</td>
                </tr>
                <tr className="border-b border-amber-500/20 bg-slate-800/30">
                  <td className="py-3 px-4 font-semibold">False Positive Rate</td>
                  <td className="text-center text-amber-400">&lt;0.3%</td>
                  <td className="text-center text-slate-400">5-15%</td>
                </tr>
                <tr className="border-b border-amber-500/20">
                  <td className="py-3 px-4 font-semibold">Expert Review</td>
                  <td className="text-center text-amber-400">✓</td>
                  <td className="text-center text-slate-500">✗</td>
                </tr>
                <tr className="border-b border-amber-500/20 bg-slate-800/30">
                  <td className="py-3 px-4 font-semibold">Detects Paraphrased AI</td>
                  <td className="text-center text-amber-400">✓</td>
                  <td className="text-center text-slate-500">✗</td>
                </tr>
                <tr className="bg-slate-800/30">
                  <td className="py-3 px-4 font-semibold">Legally Admissible</td>
                  <td className="text-center text-amber-400">✓</td>
                  <td className="text-center text-slate-500">✗</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Content Types */}
      <section id="content" className="py-20 px-4 border-t border-amber-500/20 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Content We Verify</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <FileText className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Long-Form Content</h3>
              <p className="text-slate-400">Articles, blog posts, whitepapers, research papers</p>
            </div>
            <div className="p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <MessageSquare className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Social Media</h3>
              <p className="text-slate-400">Tweets, LinkedIn posts, TikTok scripts</p>
            </div>
            <div className="p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <BookOpen className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Academic Work</h3>
              <p className="text-slate-400">Essays, dissertations, scholarly submissions</p>
            </div>
            <div className="p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <TrendingUp className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Marketing Copy</h3>
              <p className="text-slate-400">Campaign content, ads, promotional materials</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 border-t border-amber-500/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Pricing</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <h3 className="text-2xl font-bold mb-4">Starter</h3>
              <p className="text-4xl font-bold mb-2">$99</p>
              <p className="text-slate-400 text-sm mb-6">per verification</p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> Single piece</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> 24-hour turnaround</li>
              </ul>
              <button className="w-full py-2 border border-amber-500/40 rounded-lg font-bold hover:border-amber-500/60">Get Started</button>
            </div>

            <div className="p-8 border border-amber-500/50 rounded-lg bg-slate-800 ring-2 ring-amber-500/30 md:scale-105">
              <h3 className="text-2xl font-bold mb-4">Professional</h3>
              <p className="text-4xl font-bold mb-2">$2,499</p>
              <p className="text-slate-400 text-sm mb-6">per month</p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> 100 verifications</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> API access</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> Priority support</li>
              </ul>
              <button className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-lg font-bold">Get Started</button>
            </div>

            <div className="p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              <h3 className="text-2xl font-bold mb-4">Enterprise</h3>
              <p className="text-4xl font-bold mb-2">Custom</p>
              <p className="text-slate-400 text-sm mb-6">volume pricing</p>
              <ul className="space-y-2 text-sm mb-6">
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> Unlimited</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> Real-time API</li>
                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" /> 24/7 support</li>
              </ul>
              <button className="w-full py-2 border border-amber-500/40 rounded-lg font-bold hover:border-amber-500/60">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="form-section" className="py-20 px-4 border-t border-amber-500/20 bg-slate-800/30">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Start Verification</h2>
          
          {submitted ? (
            <div className="p-8 bg-emerald-500/20 border border-emerald-500/40 rounded-lg text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">Application Received!</h3>
              <p className="text-slate-300">We'll contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 p-8 border border-amber-500/20 rounded-lg bg-slate-800/50">
              {formStep === 1 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Full Name *</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Your name" className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white placeholder-slate-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@company.com" className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white placeholder-slate-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Company *</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} required placeholder="Your organization" className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white placeholder-slate-500" />
                  </div>
                </div>
              )}

              {formStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Content Type *</label>
                    <select name="contentType" value={formData.contentType} onChange={handleChange} required className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white">
                      <option value="">Select type</option>
                      <option value="articles">Long-Form Articles</option>
                      <option value="social">Social Media</option>
                      <option value="academic">Academic Work</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Monthly Volume *</label>
                    <select name="volume" value={formData.volume} onChange={handleChange} required className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white">
                      <option value="">Select volume</option>
                      <option value="1-10">1-10</option>
                      <option value="10-50">10-50</option>
                      <option value="50+">50+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Industry *</label>
                    <select name="industryVertical" value={formData.industryVertical} onChange={handleChange} required className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white">
                      <option value="">Select industry</option>
                      <option value="publishing">Publishing & Media</option>
                      <option value="academia">Academia</option>
                      <option value="saas">SaaS & Tech</option>
                    </select>
                  </div>
                </div>
              )}

              {formStep === 3 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Timeline *</label>
                    <select name="timeline" value={formData.timeline} onChange={handleChange} required className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white">
                      <option value="">Select timeline</option>
                      <option value="immediate">Within 2 weeks</option>
                      <option value="month">This month</option>
                      <option value="quarter">This quarter</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Details</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 bg-slate-700 border border-amber-500/30 rounded-lg text-white placeholder-slate-500 min-h-32" placeholder="Tell us about your needs..." />
                  </div>
                </div>
              )}

              <div className="flex gap-4 justify-between pt-4">
                {formStep > 1 && (
                  <button type="button" onClick={() => setFormStep(formStep - 1)} className="px-6 py-2 border border-amber-500/40 rounded-lg font-bold">Back</button>
                )}
                {formStep < 3 ? (
                  <button type="button" onClick={() => setFormStep(formStep + 1)} className="ml-auto px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-lg font-bold">Next</button>
                ) : (
                  <button type="submit" className="ml-auto px-8 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-lg font-bold flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Submit
                  </button>
                )}
              </div>

              <div className="flex gap-2 pt-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i <= formStep ? 'bg-amber-500' : 'bg-slate-600'}`} />
                ))}
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 border-t border-amber-500/20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">FAQ</h2>
          
          <div className="space-y-4">
            <details className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50 cursor-pointer group">
              <summary className="font-bold flex justify-between">What makes AuthenticScore different?<span className="group-open:rotate-180">▼</span></summary>
              <p className="mt-4 text-slate-400 text-sm">We combine forensic linguistic analysis with proof-of-process verification—establishing definitive chain of custody, not probability scores.</p>
            </details>

            <details className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50 cursor-pointer group">
              <summary className="font-bold flex justify-between">How accurate?<span className="group-open:rotate-180">▼</span></summary>
              <p className="mt-4 text-slate-400 text-sm">&lt;0.3% false positive rate on institutional datasets and 96%+ accuracy. Trained on 10M+ verified samples.</p>
            </details>

            <details className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50 cursor-pointer group">
              <summary className="font-bold flex justify-between">What is proof-of-process?<span className="group-open:rotate-180">▼</span></summary>
              <p className="mt-4 text-slate-400 text-sm">Chain-of-custody documentation for content creation, similar to forensic evidence standards (Federal Rule 901). Proves definitively that content is human-authored.</p>
            </details>

            <details className="p-6 border border-amber-500/20 rounded-lg bg-slate-800/50 cursor-pointer group">
              <summary className="font-bold flex justify-between">Can results be used in legal proceedings?<span className="group-open:rotate-180">▼</span></summary>
              <p className="mt-4 text-slate-400 text-sm">Yes. AuthenticScore certifications are admissible in academic misconduct hearings and legal disputes because we provide forensic proof, not statistical analysis.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 border-t border-amber-500/20 bg-slate-800/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Verify?</h2>
          <p className="text-slate-300 mb-8">Join publishers and organizations who trust AuthenticScore.</p>
          <button onClick={() => document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg">Start Free Assessment</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-500/20 bg-slate-900/50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8 text-sm">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-slate-900" style={{ background: 'linear-gradient(to bottom right, #fbbf24, #d97706)' }}>A</div>
                <span className="font-bold">AuthenticScore</span>
              </div>
              <p className="text-slate-400">Verify human authenticity in content.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#pricing" className="hover:text-amber-400">Pricing</a></li>
                <li><a href="#" className="hover:text-amber-400">API Docs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-amber-400">About</a></li>
                <li><a href="#" className="hover:text-amber-400">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-amber-400">Privacy</a></li>
                <li><a href="#" className="hover:text-amber-400">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-500/20 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 AuthenticScore. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}