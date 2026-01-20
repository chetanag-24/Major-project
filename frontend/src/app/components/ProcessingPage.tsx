import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { BookOpen, CheckCircle2, Loader2, Search, FileSearch, FileText, Sparkles } from 'lucide-react';
import { Badge } from './ui/badge';

interface ProcessingPageProps {
  topic: string;
  reviewId: string | null;
  onComplete: (review: any) => void;
  onNavigate: (page: 'output') => void;
}

interface AgentStep {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'processing' | 'completed';
  icon: any;
  details?: string[];
}

export default function ProcessingPage({ topic, reviewId, onComplete, onNavigate }: ProcessingPageProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const [steps, setSteps] = useState<AgentStep[]>([
    {
      id: 'planning',
      name: 'Planning Agent',
      description: 'Analyzing research topic and creating search strategy',
      status: 'processing',
      icon: Sparkles,
      details: [
        'Identifying key concepts and keywords',
        'Defining search parameters',
        'Creating query variations'
      ]
    },
    {
      id: 'retrieval',
      name: 'Paper Retrieval Agent',
      description: 'Searching academic databases for relevant papers',
      status: 'pending',
      icon: Search,
      details: [
        'Querying Google Scholar',
        'Searching ArXiv',
        'Accessing IEEE Xplore',
        'Checking ACM Digital Library'
      ]
    },
    {
      id: 'relevance',
      name: 'Relevance Checking Agent',
      description: 'Evaluating paper relevance and quality',
      status: 'pending',
      icon: FileSearch,
      details: [
        'Analyzing abstracts',
        'Checking citation counts',
        'Evaluating publication venues',
        'Filtering duplicate papers'
      ]
    },
    {
      id: 'summarization',
      name: 'Summarization Agent',
      description: 'Extracting key findings and contributions',
      status: 'pending',
      icon: FileText,
      details: [
        'Extracting methodologies',
        'Identifying key findings',
        'Noting limitations',
        'Capturing future work suggestions'
      ]
    },
    {
      id: 'writing',
      name: 'Literature Writing Agent',
      description: 'Generating comprehensive literature review',
      status: 'pending',
      icon: BookOpen,
      details: [
        'Structuring the review',
        'Writing introduction and background',
        'Organizing related work',
        'Identifying research gaps',
        'Generating references'
      ]
    }
  ]);

  useEffect(() => {
    if (!reviewId) return;

    let pollInterval: any;

    const checkStatus = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`/api/reviews/${reviewId}/status`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!res.ok) return;

        const data = await res.json();

        // Update steps based on backend agent status
        // Mapping backend Agent names to frontend Step IDs
        const agentMapping: Record<string, string> = {
          'Search Agent': 'planning', // Backend calls it Search, frontend Step 1 is Planning (simulated overlap)
          'Retrieval Agent': 'retrieval',
          'Relevance Checking Agent': 'relevance',
          'Summarization Agent': 'summarization',
          'Literature Writing Agent': 'writing',
          'Citation Agent': 'writing', // Map citation/verification to writing phase visually
          'Verification Agent': 'writing'
        };

        const currentAgentName = data.currentAgent;
        const mappedStepId = agentMapping[currentAgentName];

        if (mappedStepId) {
          setSteps(prevSteps => {
            const stepIndex = prevSteps.findIndex(s => s.id === mappedStepId);
            if (stepIndex === -1) return prevSteps;

            return prevSteps.map((step, index) => {
              if (index < stepIndex) return { ...step, status: 'completed' };
              if (index === stepIndex) return { ...step, status: 'processing' };
              return { ...step, status: 'pending' };
            });
          });

          // Update progress bar roughly based on step index
          const stepIndex = steps.findIndex(s => s.id === mappedStepId);
          setProgress(((stepIndex + 1) / steps.length) * 100);
        }

        if (data.status === 'COMPLETED') {
          clearInterval(pollInterval);
          setProgress(100);
          setSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));
          setTimeout(() => {
            onComplete(data.result);
          }, 1000);
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    };

    pollInterval = setInterval(checkStatus, 2000);
    checkStatus(); // Initial check

    return () => clearInterval(pollInterval);
  }, [reviewId]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Processing Literature Review</h1>
              <p className="text-sm text-gray-600">{topic}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overall Progress */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Multi-Agent System Processing</CardTitle>
                <CardDescription>
                  Step {currentStep + 1} of {steps.length}
                </CardDescription>
              </div>
              <Badge variant="secondary">{Math.round(progress)}%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        {/* Agent Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.status === 'processing';
            const isCompleted = step.status === 'completed';

            return (
              <Card
                key={step.id}
                className={`transition-all ${isActive ? 'ring-2 ring-blue-500 shadow-lg' : ''
                  }`}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${isCompleted ? 'bg-green-100' :
                      isActive ? 'bg-blue-100' :
                        'bg-gray-100'
                      }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      ) : isActive ? (
                        <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
                      ) : (
                        <Icon className="h-6 w-6 text-gray-400" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg">{step.name}</CardTitle>
                        {isCompleted && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            Completed
                          </Badge>
                        )}
                        {isActive && (
                          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                            Processing
                          </Badge>
                        )}
                      </div>
                      <CardDescription>{step.description}</CardDescription>

                      {isActive && step.details && (
                        <ul className="mt-3 space-y-1">
                          {step.details.map((detail, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                              <div className="h-1 w-1 rounded-full bg-blue-600" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Live Stats */}
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <Card>
            <CardHeader>
              <CardDescription>Papers Retrieved</CardDescription>
              <CardTitle className="text-2xl">
                {currentStep >= 1 ? '127' : '0'}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Relevant Papers</CardDescription>
              <CardTitle className="text-2xl">
                {currentStep >= 2 ? '45' : '0'}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>Papers Summarized</CardDescription>
              <CardTitle className="text-2xl">
                {currentStep >= 3 ? '45' : '0'}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      </main>
    </div>
  );
}
