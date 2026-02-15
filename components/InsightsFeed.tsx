import React from 'react';
import { Card } from './ui/Card';
import { Insight } from '../types';
import { Sparkles, AlertTriangle, Lightbulb, ExternalLink, Zap } from 'lucide-react';

const MOCK_INSIGHTS: Insight[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Corte de Café',
    description: 'Gastaste 45€ em cafés este mês. Se reduzires para metade, poupas 270€/ano.',
    potentialValue: 270,
  },
  {
    id: '2',
    type: 'opportunity',
    title: 'Freelance: Tradução',
    description: 'Plataformas como Upwork estão com alta procura para PT-EN. Com o teu perfil, podes ganhar 15€/hora.',
    tags: ['Freelance', 'Remoto'],
    potentialValue: 2400
  },
  {
    id: '3',
    type: 'tip',
    title: 'Otimização de Subscrições',
    description: 'Detetámos 3 serviços de streaming. Podes poupar 12€/mês cancelando o menos usado.',
    potentialValue: 144
  },
  {
    id: '4',
    type: 'opportunity',
    title: 'Micro-Task: Treino de IA',
    description: 'Empresas pagam para validar respostas de IA em Português. Dedica 30min/dia.',
    tags: ['IA', 'Side Hustle'],
    potentialValue: 150
  }
];

export const InsightsFeed: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-accent" />
            Insights & Oportunidades
          </h2>
          <p className="text-muted-foreground">Sugestões personalizadas pela IA para maximizar a tua carteira.</p>
        </div>
        <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-semibold border border-accent/20">
          BETA v0.9
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_INSIGHTS.map((insight) => (
          <Card key={insight.id} className="hover:border-accent/30 transition-all cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg flex-shrink-0 ${
                insight.type === 'alert' ? 'bg-orange-500/10 text-orange-500' :
                insight.type === 'opportunity' ? 'bg-indigo-500/10 text-indigo-500' :
                'bg-emerald-500/10 text-emerald-500'
              }`}>
                {insight.type === 'alert' && <AlertTriangle size={24} />}
                {insight.type === 'opportunity' && <Zap size={24} />}
                {insight.type === 'tip' && <Lightbulb size={24} />}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-accent transition-colors">
                    {insight.title}
                  </h3>
                  {insight.potentialValue && (
                     <span className="text-xs font-mono bg-secondary px-2 py-1 rounded text-emerald-400 border border-white/5">
                       +{insight.potentialValue}€/ano
                     </span>
                  )}
                </div>
                
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {insight.description}
                </p>

                {insight.tags && (
                  <div className="flex gap-2 mt-4">
                    {insight.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-full bg-secondary border border-white/5 text-muted-foreground">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity self-center">
                 <ExternalLink size={16} className="text-muted-foreground" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};