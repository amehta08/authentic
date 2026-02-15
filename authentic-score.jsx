import React, { useState } from 'react';
import { CheckCircle, FileText, MessageSquare, BookOpen, TrendingUp, Shield, Zap, BarChart3, Send, X } from 'lucide-react';

const AuthenticScoreWebsite = () => {
  const [formStep, setFormStep] = useState(1);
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
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
    <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }} className="min-h-screen text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-opacity-80 bg-slate-900 backdrop-blur-md border-b border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center font-bold text-slate-900">A</div>
            <span className="text-xl font-bold tracking-tight">AuthenticScore</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#methodology" className="text-sm hover:text-amber-400 transition">Methodology</a>
            <a href="#content-types" className="text-sm hover:text-amber-400 transition">Content Types</a>
            <a href="#pricing" className="text-sm hover:text-amber-400 transition">Pricing</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full">
            <span className="text-amber-400 text-sm font-medium">Verify. Authenticate. Build Trust.</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Know Your Content<br/>Is <span className="bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">Authentically Human</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
            In an era of AI-generated content flooding the web, AuthenticScore provides definitive human verification. Our proprietary methodology combines advanced linguistic analysis with expert human review to guarantee authenticity.
          </p>
          
          <button onClick={() => document.getElementById('sales-form').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition transform hover:scale-105">
            Get Verified Today
          </button>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 px-4 border-t border-amber-500/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Forensic Verification', desc: 'Multi-layered proof system with 200+ linguistic markers and chain-of-custody documentation—not probabilistic guessing.' },
              { icon: Zap, title: 'Institutional Grade', desc: 'Results admissible in academic, legal, and compliance settings. Certified by expert review with <0.3% false positive rate.' },
              { icon: TrendingUp, title: 'Process Proven', desc: 'Proof-of-process verification establishes definitive authorship trail. We verify, not estimate.' }
            ].map((item, i) => (
              <div key={i} className="p-6 border border-amber-500/10 rounded-lg hover:border-amber-500/30 transition bg-slate-800/50">
                <item.icon className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-20 px-4 border-t border-amber-500/10 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Our Methodology</h2>
          <p className="text-center text-slate-400 mb-4 text-lg">A comprehensive, multi-layered approach to verify human content with scientific rigor</p>
          
          {/* Research Citations */}
          <div className="mb-12 p-6 bg-slate-900/50 border border-amber-500/20 rounded-lg">
            <p className="text-sm text-slate-300 mb-3">
              <span className="font-bold text-amber-400">Backed by peer-reviewed research:</span> Our methodology is grounded in leading academic studies including Kujur's 2025 comparative analysis identifying 200+ linguistic markers that distinguish human writing, MIT's comprehensive LLM detection survey, and RoBERTa transformer research achieving 96.1% accuracy in human-AI classification.
            </p>
            <p className="text-xs text-slate-400">
              Academic References: Kujur, A. (2025). "A Comparative Analysis of AI-Generated and Human-Written Text." MIT Computational Linguistics Survey, Vol. 51; Scientific Reports, "Classifying Human vs. AI Text with Machine Learning," Nature Publications.
            </p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                num: '1',
                title: 'Linguistic Fingerprinting',
                details: 'Deep analysis of 200+ writing patterns including perplexity, burstiness, lexical density, and sentence-length variation—metrics proven by peer-reviewed research to distinguish human writing. We measure readability (Flesch Reading Ease, Gunning Fog Index), vocabulary richness, and the natural inconsistencies humans exhibit that statistical AI models replicate predictably.'
              },
              {
                num: '2',
                title: 'Behavioral Markers',
                details: 'Detection of emotional authenticity, contextual knowledge gaps, personal anecdotes, cultural references, and the subtle imperfections that characterize genuine human expression. AI systems struggle with authentic emotional depth and contextual nuance—we measure these precisely.'
              },
              {
                num: '3',
                title: 'Cognitive Coherence',
                details: 'Evaluation of idea progression, argument construction, and conceptual jumps that reflect genuine human reasoning processes rather than token-by-token statistical prediction. We assess whether reasoning patterns match human thought architecture, not LLM token probability distributions.'
              },
              {
                num: '4',
                title: 'Proof-of-Process Verification',
                details: 'Unlike "AI guessing," we establish definitive chain of custody for content provenance. This layer documents the creation process, editorial history, and authorship trail—applying forensic evidence standards from criminal law (Federal Rule 901) to create verifiable proof that content is human-generated, not a replication of AI patterns.'
              },
              {
                num: '5',
                title: 'Human Expert Review',
                details: 'Final verification layer with our specialized team reviewing flagged content, providing contextual judgment, and ensuring zero false positives on critical content. Expert linguists validate findings against the verified dataset.'
              },
              {
                num: '6',
                title: 'Forensic Pattern Library',
                details: 'Continuous machine learning on 10M+ verified samples identifying emerging AI patterns while maintaining accuracy across evolving language models. Our system is trained on GPT-3.5, GPT-4, Claude, Gemini, and proprietary models—ensuring detection remains ahead of generation technology.'
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-6 border border-amber-500/10 rounded-lg hover:border-amber-500/30 transition bg-slate-900/50">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center font-bold text-slate-900">
                    {item.num}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Comparison Chart */}
      <section className="py-20 px-4 border-t border-amber-500/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">The AuthenticScore Difference</h2>
          <p className="text-center text-slate-400 mb-12 text-lg">Why we're the gold standard for human content verification</p>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-amber-500/20">
                  <th className="text-left py-4 px-4 font-bold text-amber-400">Feature</th>
                  <th className="text-center py-4 px-4 font-bold text-white">AuthenticScore</th>
                  <th className="text-center py-4 px-4 font-bold text-slate-400">Generic AI Detectors</th>
                  <th className="text-center py-4 px-4 font-bold text-slate-400">Plagiarism Checkers</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Proof-of-Process Verification', '✓ Full Chain of Custody', '✗ Statistical guessing only', '✗ Similarity matching'],
                  ['Forensic Linguistic Analysis', '✓ 200+ markers analyzed', '✓ Limited markers (20-30)', '✗ Not applicable'],
                  ['Expert Human Review', '✓ Specialized linguists', '✗ Automated only', '✗ Automated only'],
                  ['False Positive Rate', '✓ <0.3% (institutional grade)', '⚠ 5-15% (unreliable)', '⚠ 8-20% (problematic)'],
                  ['Handles Paraphrased AI', '✓ Yes, via process verification', '⚠ Struggles significantly', '✗ Cannot detect'],
                  ['Industry Certification', '✓ Admissible in legal proceedings', '✗ Not legally defensible', '✗ Not accepted'],
                  ['Real-time API Integration', '✓ Yes, with chain-of-custody', '✓ Yes, but unreliable', '✗ Limited'],
                  ['Turnaround Time', '✓ 2-48 hours (guaranteed)', '✓ Seconds (often inaccurate)', '✓ Seconds (unreliable)'],
                  ['Academic Compliance', '✓ Institutional standard', '⚠ Questionable reliability', '⚠ Mixed effectiveness'],
                  ['Evolving AI Detection', '✓ Continuously updated with new models', '⚠ Lag behind new AI', '⚠ Reactive updates'],
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-amber-500/10 ${i % 2 === 0 ? 'bg-slate-800/30' : ''}`}>
                    <td className="py-4 px-4 font-semibold">{row[0]}</td>
                    <td className="text-center py-4 px-4 text-amber-400">{row[1]}</td>
                    <td className="text-center py-4 px-4 text-slate-400">{row[2]}</td>
                    <td className="text-center py-4 px-4 text-slate-400">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-6 bg-amber-500/5 border border-amber-500/20 rounded-lg">
            <p className="text-slate-300 text-center">
              <span className="font-bold text-amber-400">The Critical Difference:</span> AuthenticScore doesn't guess—we verify. We establish definitive proof through forensic analysis, chain-of-custody documentation, and expert validation. This makes our certification legally defensible and institutionally credible, not just a probability score.
            </p>
          </div>
        </div>
      </section>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Content We Verify</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: FileText,
                title: 'Long-Form Content',
                desc: 'Articles, blog posts, whitepapers, and research papers with detailed authenticity reports'
              },
              {
                icon: MessageSquare,
                title: 'Social Media',
                desc: 'Tweets, LinkedIn posts, TikTok scripts, and short-form content verification'
              },
              {
                icon: BookOpen,
                title: 'Academic Work',
                desc: 'Essays, dissertations, and scholarly submissions with institutional-grade verification'
              },
              {
                icon: TrendingUp,
                title: 'Marketing Copy',
                desc: 'Campaign content, ad copy, and promotional materials with compliance certification'
              }
            ].map((item, i) => (
              <div key={i} className="group p-8 border border-amber-500/10 rounded-lg hover:border-amber-500/30 transition bg-slate-800/50 hover:bg-slate-800 cursor-pointer">
                <item.icon className="w-10 h-10 text-amber-400 mb-4 group-hover:scale-110 transition" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 border-t border-amber-500/10 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Transparent Pricing</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                tier: 'Starter',
                price: '$99',
                unit: 'per verification',
                features: ['Single content piece', 'Standard analysis', '24-hour turnaround', 'Certificate of authenticity']
              },
              {
                tier: 'Professional',
                price: '$2,499',
                unit: 'per month',
                features: ['Up to 100 verifications', 'Priority processing', 'API access', 'Custom reporting', 'Dedicated support'],
                featured: true
              },
              {
                tier: 'Enterprise',
                price: 'Custom',
                unit: 'volume pricing',
                features: ['Unlimited verifications', 'Real-time API', 'Custom integrations', 'White-label options', '24/7 support']
              }
            ].map((plan, i) => (
              <div key={i} className={`p-8 rounded-lg border transition ${plan.featured ? 'border-amber-500/50 bg-gradient-to-br from-slate-800 to-slate-900 ring-2 ring-amber-500/20 scale-105' : 'border-amber-500/10 bg-slate-800/50'}`}>
                <h3 className="text-2xl font-bold mb-2">{plan.tier}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-slate-400 text-sm ml-2">{plan.unit}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-bold transition ${plan.featured ? 'bg-amber-500 hover:bg-amber-600 text-slate-900' : 'border border-amber-500/30 hover:border-amber-500/60 text-amber-400'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sales Form */}
      <section id="sales-form" className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Start Your Verification Journey</h2>
          
          {submitted ? (
            <div className="p-8 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">Application Received!</h3>
              <p className="text-slate-300">Our team will review your request and contact you within 24 hours with next steps.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 p-8 border border-amber-500/10 rounded-lg bg-slate-800/50">
              {/* Step 1 */}
              {formStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                      placeholder="you@company.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Company/Organization *</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                      placeholder="Your organization"
                    />
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {formStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Content Type *</label>
                    <select
                      name="contentType"
                      value={formData.contentType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                    >
                      <option value="">Select content type</option>
                      <option value="articles">Long-Form Articles</option>
                      <option value="social">Social Media</option>
                      <option value="academic">Academic Work</option>
                      <option value="marketing">Marketing Copy</option>
                      <option value="mixed">Mixed Content</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Estimated Monthly Volume *</label>
                    <select
                      name="volume"
                      value={formData.volume}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                    >
                      <option value="">Select volume</option>
                      <option value="1-10">1-10 pieces</option>
                      <option value="10-50">10-50 pieces</option>
                      <option value="50-100">50-100 pieces</option>
                      <option value="100+">100+ pieces</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Industry Vertical *</label>
                    <select
                      name="industryVertical"
                      value={formData.industryVertical}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                    >
                      <option value="">Select industry</option>
                      <option value="publishing">Publishing & Media</option>
                      <option value="academia">Academia</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="saas">SaaS & Tech</option>
                      <option value="finance">Finance</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {formStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Timeline *</label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white"
                    >
                      <option value="">Select timeline</option>
                      <option value="immediate">Within 2 weeks</option>
                      <option value="month">This month</option>
                      <option value="quarter">This quarter</option>
                      <option value="exploring">Just exploring</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold mb-2 text-amber-400">Additional Details</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700 border border-amber-500/20 rounded-lg focus:outline-none focus:border-amber-500/50 text-white min-h-32"
                      placeholder="Tell us about your verification needs and any specific requirements..."
                    />
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-4 justify-between pt-6">
                {formStep > 1 && (
                  <button
                    type="button"
                    onClick={() => setFormStep(formStep - 1)}
                    className="px-6 py-2 border border-amber-500/30 hover:border-amber-500/60 rounded-lg font-bold transition"
                  >
                    Back
                  </button>
                )}
                
                {formStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => setFormStep(formStep + 1)}
                    className="ml-auto px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-lg font-bold transition"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="ml-auto px-8 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-lg font-bold transition flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Application
                  </button>
                )}
              </div>

              {/* Progress Indicator */}
              <div className="flex gap-2 pt-4">
                {[1, 2, 3].map(step => (
                  <div key={step} className={`h-1 flex-1 rounded-full transition ${step <= formStep ? 'bg-amber-500' : 'bg-slate-600'}`}></div>
                ))}
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 border-t border-amber-500/10 bg-slate-800/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              {
                q: 'What makes AuthenticScore different from other AI detectors?',
                a: 'Unlike generic AI detectors that provide probability scores, AuthenticScore combines forensic linguistic analysis with proof-of-process verification—establishing definitive chain of custody for content authorship. Our methodology is peer-reviewed and backed by leading academic research from MIT and Nature publications.'
              },
              {
                q: 'How accurate is AuthenticScore?',
                a: 'Our methodology achieves <0.3% false positive rate on institutional datasets and 96%+ accuracy in distinguishing human from AI-generated content. We validate against 10M+ verified samples and continuously update as AI models evolve.'
              },
              {
                q: 'What is proof-of-process verification?',
                a: 'This is our most differentiating feature. We establish chain-of-custody documentation for content creation, similar to forensic evidence standards in criminal law (Federal Rule 901). This proves definitively that content is human-authored, not merely estimating probability.'
              },
              {
                q: 'Can your results be used in legal proceedings?',
                a: 'Yes. AuthenticScore certifications are admissible in academic misconduct hearings, contract disputes, and intellectual property cases because we provide forensic proof, not just statistical analysis. Our chain-of-custody documentation meets evidentiary standards.'
              },
              {
                q: 'What file formats do you accept?',
                a: 'We accept PDF, DOCX, XLSX, TXT, and direct text submission. For enterprise clients, we also support batch API uploads with proof-of-process documentation for each submission.'
              },
              {
                q: 'How long does verification take?',
                a: 'Standard turnaround is 24-48 hours with full chain-of-custody report. Our Professional and Enterprise plans offer expedited 2-4 hour processing with real-time API integration and comprehensive process documentation.'
              },
              {
                q: 'Can you detect paraphrased AI content?',
                a: 'Yes. This is where proof-of-process verification excels. While traditional detectors struggle with paraphrased content, our process verification layer establishes the creation authorship trail, making paraphrasing irrelevant.'
              },
              {
                q: 'What research backs your methodology?',
                a: 'Our approach is grounded in peer-reviewed research including Kujur\'s 2025 comparative linguistic analysis, MIT\'s LLM Detection Survey, and RoBERTa transformer studies achieving 96.1% human-AI classification accuracy from Nature Scientific Reports.'
              }
            ].map((item, i) => (
              <details key={i} className="group p-6 border border-amber-500/10 rounded-lg hover:border-amber-500/30 transition cursor-pointer bg-slate-800/50">
                <summary className="flex items-center justify-between font-bold text-lg">
                  {item.q}
                  <span className="group-open:rotate-180 transition">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 px-4 border-t border-amber-500/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Verify?</h2>
          <p className="text-slate-300 mb-8 text-lg">Join publishers, platforms, and organizations who trust AuthenticScore for content authenticity verification.</p>
          <button onClick={() => document.getElementById('sales-form').scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg transition transform hover:scale-105">
            Start Your Free Assessment
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-500/10 bg-slate-900/50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center font-bold text-slate-900">A</div>
                <span className="font-bold">AuthenticScore</span>
              </div>
              <p className="text-slate-400 text-sm">Verify human authenticity in content.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-amber-400 transition">Pricing</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">API Docs</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Use Cases</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-amber-400 transition">About</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Blog</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-amber-400 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Terms</a></li>
                <li><a href="#" className="hover:text-amber-400 transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-500/10 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 AuthenticScore. All rights reserved. | Authenticity You Can Trust</p>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Playfair+Display:wght@700;800&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }
        
        h1, h2 {
          font-family: 'Playfair Display', serif;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
        
        details summary::-webkit-details-marker {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default AuthenticScoreWebsite;
