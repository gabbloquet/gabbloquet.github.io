import SectionHeader from './SectionHeader';

type ServiceProps = {
    label: string;
    title: string;
    children: React.ReactNode;
};

const ServiceCard = ({label, title, children}: ServiceProps) => (
    <div className="border border-hairline rounded-md bg-white p-8 flex flex-col">
        <p className="font-mono text-xs text-muted mb-4">{label}</p>
        <h3 className="font-display text-xl font-semibold text-ink mb-3">{title}</h3>
        <p className="text-muted leading-relaxed">{children}</p>
    </div>
);

const ServiceRow = ({label, title, children}: ServiceProps) => (
    <div className="border border-hairline rounded-md bg-white p-8 md:flex md:items-baseline md:gap-10">
        <p className="font-mono text-xs text-muted mb-4 md:mb-0 md:w-32 shrink-0">
            {label}
        </p>
        <div>
            <h3 className="font-display text-xl font-semibold text-ink mb-3">{title}</h3>
            <p className="text-muted leading-relaxed max-w-2xl">{children}</p>
        </div>
    </div>
);

const Services = () => (
    <section id="services" className="py-24 border-t border-hairline scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="// services" title="Ce que je fais pour vous"/>

            <p className="font-display text-2xl md:text-3xl font-medium tracking-tight text-ink max-w-3xl mb-14">
                Construire · Fiabiliser · <span className="text-accent">Transmettre.</span>
            </p>

            {/* L'offre principale : la mission, et la montée en compétences agentique de l'équipe */}
            <div className="grid md:grid-cols-2 gap-6 items-stretch">
                <ServiceCard label="le cœur" title="AI Engineer en mission">
                    Intégré à votre équipe produit, je construis les fonctionnalités IA de votre
                    produit en Java avec Spring AI : RAG, agents IA, LLM. Je les fiabilise avec des
                    benchmarks et du LLM as a judge avant chaque changement de modèle, et je fais
                    monter l'équipe en développement agentique.
                </ServiceCard>

                <ServiceCard label="avec votre équipe" title="Accompagnement au développement agentique">
                    Claude Code sur tout le cycle : fonctionnalités, tests, montées de version,
                    infra, revues de code et de sécurité. Toujours cadré par des specs et des tests.
                    <span className="block mt-3 text-ink">
                        C'est ma pratique au quotidien, et celle que j'ai transmise à l'équipe de LégiPilot.
                    </span>
                </ServiceCard>
            </div>

            <div className="space-y-6 mt-6">
                <ServiceRow label="dans la durée" title="Direction technique fractionnée (CTO)">
                    Je tiens le rôle de CTO sur vos sujets stratégiques : architecture,
                    roadmap, qualité, équipe.
                </ServiceRow>

                <ServiceRow label="au forfait" title="Audit de votre système">
                    Je regarde votre système, je vous dis ce qui tient et ce qui ne tient pas,
                    avec un livrable écrit. Court, à prix fixe.
                </ServiceRow>
            </div>
        </div>
    </section>
);

export default Services;
