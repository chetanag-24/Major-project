import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { BookOpen, ArrowLeft, Lightbulb, Target, TrendingUp, AlertCircle, Rocket, Users } from 'lucide-react';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface SuggestionsPageProps {
  review: any;
  onNavigate: (page: 'output' | 'dashboard') => void;
}

export default function SuggestionsPage({ review, onNavigate }: SuggestionsPageProps) {
  const futureDirections = [
    {
      id: 1,
      title: 'Scalable Deep Learning Architectures',
      priority: 'High',
      description: 'Develop novel neural network architectures that can efficiently scale to billions of parameters while maintaining computational efficiency and interpretability.',
      potentialImpact: 'Revolutionary',
      suggestedApproach: [
        'Investigate sparse attention mechanisms',
        'Explore mixture-of-experts models',
        'Design efficient parameter-sharing strategies',
        'Develop hardware-aware architecture search methods'
      ],
      estimatedEffort: '2-3 years',
      collaborationOpportunities: ['Computer Architecture Groups', 'Cloud Computing Teams']
    },
    {
      id: 2,
      title: 'Interpretable AI for Critical Applications',
      priority: 'High',
      description: 'Create frameworks that provide human-understandable explanations for AI decisions in high-stakes domains like healthcare, finance, and autonomous systems.',
      potentialImpact: 'High',
      suggestedApproach: [
        'Develop attention visualization techniques',
        'Create counterfactual explanation systems',
        'Design interactive debugging tools',
        'Establish evaluation metrics for interpretability'
      ],
      estimatedEffort: '1-2 years',
      collaborationOpportunities: ['Healthcare Institutions', 'Regulatory Bodies']
    },
    {
      id: 3,
      title: 'Cross-Domain Transfer Learning',
      priority: 'Medium',
      description: 'Investigate mechanisms that enable knowledge transfer across fundamentally different domains, reducing the need for domain-specific training data.',
      potentialImpact: 'High',
      suggestedApproach: [
        'Study domain-invariant representations',
        'Develop meta-learning algorithms',
        'Create unified embedding spaces',
        'Design adaptive fine-tuning strategies'
      ],
      estimatedEffort: '2-3 years',
      collaborationOpportunities: ['Multi-disciplinary Research Teams']
    },
    {
      id: 4,
      title: 'Energy-Efficient AI Computing',
      priority: 'High',
      description: 'Design algorithms and hardware co-optimizations that dramatically reduce the energy consumption of AI systems without sacrificing performance.',
      potentialImpact: 'Revolutionary',
      suggestedApproach: [
        'Explore quantization and pruning techniques',
        'Develop neuromorphic computing approaches',
        'Create dynamic computation graphs',
        'Design energy-aware training procedures'
      ],
      estimatedEffort: '3-4 years',
      collaborationOpportunities: ['Hardware Manufacturers', 'Green Computing Initiatives']
    }
  ];

  const openProblems = [
    {
      problem: 'Catastrophic Forgetting in Continual Learning',
      description: 'Neural networks tend to forget previously learned tasks when trained on new ones. Developing mechanisms for lifelong learning without catastrophic forgetting remains a fundamental challenge.',
      whyImportant: 'Essential for deploying AI systems that must adapt to changing environments over time.',
      currentLimitations: 'Existing approaches like elastic weight consolidation and progressive neural networks have limited scalability.'
    },
    {
      problem: 'Out-of-Distribution Generalization',
      description: 'Current models struggle to generalize to data distributions significantly different from their training data, limiting real-world deployment.',
      whyImportant: 'Critical for safety and reliability in production systems where test conditions may differ from training.',
      currentLimitations: 'Most approaches focus on specific types of distribution shifts rather than general solutions.'
    },
    {
      problem: 'Sample Efficiency in Deep Reinforcement Learning',
      description: 'Deep RL methods require enormous amounts of experience to learn effective policies, making them impractical for many real-world applications.',
      whyImportant: 'Improving sample efficiency could enable RL in domains where data collection is expensive or dangerous.',
      currentLimitations: 'Model-based RL and offline RL show promise but face challenges in complex environments.'
    },
    {
      problem: 'Fairness and Bias Mitigation',
      description: 'AI systems often perpetuate or amplify societal biases present in training data, raising ethical and legal concerns.',
      whyImportant: 'Ensuring fairness is crucial for responsible AI deployment in areas affecting human lives.',
      currentLimitations: 'Trade-offs between different fairness definitions and between fairness and accuracy are not well understood.'
    }
  ];

  const recommendedMethodologies = [
    {
      methodology: 'Transformer-based Architectures',
      useCases: ['Natural Language Processing', 'Computer Vision', 'Multi-modal Learning'],
      advantages: ['Parallelizable training', 'Effective long-range dependencies', 'Transfer learning capabilities'],
      considerations: ['High computational cost', 'Requires large datasets', 'Memory intensive'],
      resources: ['Attention Is All You Need paper', 'Hugging Face Transformers library']
    },
    {
      methodology: 'Graph Neural Networks',
      useCases: ['Social Network Analysis', 'Molecular Property Prediction', 'Knowledge Graphs'],
      advantages: ['Handles non-Euclidean data', 'Captures relational information', 'Scalable to large graphs'],
      considerations: ['Over-smoothing in deep networks', 'Limited theoretical understanding', 'Choice of aggregation function'],
      resources: ['PyTorch Geometric', 'Deep Graph Library (DGL)']
    },
    {
      methodology: 'Self-Supervised Learning',
      useCases: ['Limited labeled data scenarios', 'Pre-training for downstream tasks', 'Representation learning'],
      advantages: ['Reduces annotation costs', 'Learns robust representations', 'Scalable to massive datasets'],
      considerations: ['Pretext task design is crucial', 'May not capture task-specific features', 'Requires careful fine-tuning'],
      resources: ['SimCLR', 'BERT', 'MAE frameworks']
    },
    {
      methodology: 'Federated Learning',
      useCases: ['Privacy-sensitive applications', 'Edge computing', 'Healthcare data analysis'],
      advantages: ['Preserves data privacy', 'Enables collaborative learning', 'Reduces data transfer costs'],
      considerations: ['Non-IID data distribution', 'Communication overhead', 'System heterogeneity'],
      resources: ['TensorFlow Federated', 'PySyft']
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Revolutionary':
        return 'text-purple-600';
      case 'High':
        return 'text-blue-600';
      case 'Medium':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => onNavigate('output')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-600 rounded-lg">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Research Suggestions</h1>
                <p className="text-sm text-gray-600">AI-generated future research directions</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Future Research Directions */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Future Research Directions</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Based on the analysis of current literature, these research directions show significant potential for impact.
          </p>
          
          <div className="space-y-6">
            {futureDirections.map((direction) => (
              <Card key={direction.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle>{direction.title}</CardTitle>
                        <Badge className={getPriorityColor(direction.priority)}>
                          {direction.priority} Priority
                        </Badge>
                      </div>
                      <CardDescription>{direction.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Potential Impact</p>
                      <p className={`text-sm font-medium ${getImpactColor(direction.potentialImpact)}`}>
                        {direction.potentialImpact}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Estimated Effort</p>
                      <p className="text-sm text-gray-600">{direction.estimatedEffort}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Suggested Approach</p>
                    <ul className="space-y-1">
                      {direction.suggestedApproach.map((approach, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-blue-600 mt-1">•</span>
                          {approach}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Collaboration Opportunities</p>
                    <div className="flex flex-wrap gap-2">
                      {direction.collaborationOpportunities.map((collab, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {collab}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-8" />

        {/* Open Problems */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="h-6 w-6 text-orange-600" />
            <h2 className="text-2xl font-bold text-gray-900">Open Problems</h2>
          </div>
          <p className="text-gray-600 mb-6">
            Fundamental challenges that remain unsolved and present opportunities for breakthrough research.
          </p>

          <div className="space-y-4">
            {openProblems.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{item.problem}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Why It's Important</p>
                    <p className="text-sm text-gray-600">{item.whyImportant}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Current Limitations</p>
                    <p className="text-sm text-gray-600">{item.currentLimitations}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-8" />

        {/* Recommended Methodologies */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Target className="h-6 w-6 text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900">Recommended Methodologies</h2>
          </div>
          <p className="text-gray-600 mb-6">
            State-of-the-art methodologies and frameworks suited for different research scenarios.
          </p>

          <div className="space-y-4">
            {recommendedMethodologies.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{item.methodology}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Use Cases</p>
                    <div className="flex flex-wrap gap-2">
                      {item.useCases.map((useCase, i) => (
                        <Badge key={i} variant="outline">{useCase}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">Advantages</p>
                      <ul className="space-y-1">
                        {item.advantages.map((advantage, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="text-green-600 mt-1">✓</span>
                            {advantage}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2">Considerations</p>
                      <ul className="space-y-1">
                        {item.considerations.map((consideration, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="text-orange-600 mt-1">⚠</span>
                            {consideration}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Resources</p>
                    <div className="flex flex-wrap gap-2">
                      {item.resources.map((resource, i) => (
                        <Badge key={i} variant="secondary" className="bg-blue-50 text-blue-700">
                          {resource}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Action Button */}
        <div className="mt-8 flex justify-center">
          <Button onClick={() => onNavigate('dashboard')} size="lg">
            <BookOpen className="h-5 w-5 mr-2" />
            Return to Dashboard
          </Button>
        </div>
      </main>
    </div>
  );
}
