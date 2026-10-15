import SectionHeader from './SectionHeader';
import {Download} from 'lucide-react';
import {CONTACT_MAILTO, CV_URL, EMAIL, LOCATION} from '../constants';

const Contact = () => (
    <section id="contact" className="py-24 border-t border-hairline scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
                eyebrow="// contact"
                title="Travaillons ensemble"
                lede="Des fonctionnalités IA à construire en Java avec Spring AI : RAG, agents IA, LLM ? Parlons-en."
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 print:hidden">
                <a
                    href={CV_URL}
                    download
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-paper font-medium rounded-md hover:bg-accent-dark transition-colors"
                >
                    <Download size={18}/>
                    Télécharger mon CV
                </a>
                <span className="text-sm text-muted">
                    ou{' '}
                    <a href={CONTACT_MAILTO} className="text-accent hover:text-accent-dark transition-colors">
                        écrivez-moi
                    </a>
                </span>
            </div>

            <dl className="grid sm:grid-cols-2 gap-8 mt-14 border-t border-hairline pt-10">
                <div>
                    <dt className="font-mono text-xs text-muted mb-2">email</dt>
                    <dd>
                        <a
                            href={`mailto:${EMAIL}`}
                            className="text-ink hover:text-accent transition-colors break-all"
                        >
                            {EMAIL}
                        </a>
                    </dd>
                </div>
                <div>
                    <dt className="font-mono text-xs text-muted mb-2">localisation</dt>
                    <dd className="text-ink">{LOCATION}</dd>
                </div>
            </dl>
        </div>
    </section>
);

export default Contact;
