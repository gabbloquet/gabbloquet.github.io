import SectionHeader from './SectionHeader';

const News = () => (
    <section id="apropos" className="py-24 border-t border-hairline scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="// à propos" title="En quelques mots"/>

            <div className="max-w-3xl space-y-6">
                <p className="text-lg text-muted leading-relaxed">
                    Des fonctionnalités IA qui tiennent en production : c'est ce que j'apporte, en
                    alliant une exigence forte d'<strong className="font-medium text-ink">architecture
                    logicielle</strong> (Java, DDD) à l'<strong className="font-medium text-ink">IA en
                    production</strong> (RAG, agents, evals).
                </p>

                <p className="text-muted leading-relaxed">
                    Opérateur, pas théoricien : je construis et je livre. De l'idée au déploiement,
                    avec une <strong className="font-medium text-ink">exigence craft</strong> qui ne se
                    négocie pas : du code lisible, des systèmes maintenables, des bases qui durent.
                </p>

                <p className="text-muted leading-relaxed">
                    Je tire l'IA vers la valeur réelle plutôt que la démo, et je fais monter les
                    équipes en <strong className="font-medium text-ink">développement agentique</strong>,
                    cadré par des specs et des tests, pour que la qualité reste après mon départ.
                </p>
            </div>
        </div>
    </section>
);

export default News;
