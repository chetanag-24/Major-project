import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BookOpen, ArrowLeft, FileText, Quote, Calendar, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface EvaluationPageProps {
  review: any;
  onNavigate: (page: 'output' | 'dashboard') => void;
}

export default function EvaluationPage({ review, onNavigate }: EvaluationPageProps) {
  // Mock data for visualizations
  const papersByYear = [
    { year: '2020', papers: 8 },
    { year: '2021', papers: 12 },
    { year: '2022', papers: 10 },
    { year: '2023', papers: 9 },
    { year: '2024', papers: 4 },
    { year: '2025', papers: 2 }
  ];

  const papersBySource = [
    { source: 'IEEE', count: 15, color: '#3b82f6' },
    { source: 'ACM', count: 12, color: '#8b5cf6' },
    { source: 'Springer', count: 8, color: '#10b981' },
    { source: 'ArXiv', count: 6, color: '#f59e0b' },
    { source: 'Others', count: 4, color: '#6b7280' }
  ];

  const citationTrend = [
    { year: '2020', citations: 45 },
    { year: '2021', citations: 127 },
    { year: '2022', citations: 284 },
    { year: '2023', citations: 412 },
    { year: '2024', citations: 289 },
    { year: '2025', citations: 90 }
  ];

  const topCitedPapers = [
    {
      title: 'Foundational Framework for Modern Approaches',
      authors: 'Smith, J., Brown, A., & Davis, M.',
      year: 2020,
      citations: 847,
      relevance: 'High'
    },
    {
      title: 'Hybrid Methodologies: Combining Traditional and Modern',
      authors: 'Chen, L., Wang, Y., & Zhang, H.',
      year: 2023,
      citations: 412,
      relevance: 'High'
    },
    {
      title: 'Scalable Algorithms for Large-Scale Applications',
      authors: 'Johnson, R., & Lee, S.',
      year: 2021,
      citations: 356,
      relevance: 'Medium'
    },
    {
      title: 'Applications in Healthcare: A Comprehensive Study',
      authors: 'Rodriguez, M., Santos, P., & Kumar, A.',
      year: 2023,
      citations: 289,
      relevance: 'High'
    },
    {
      title: 'Adaptive Parameter Tuning for Dynamic Environments',
      authors: 'Wang, X., & Kumar, V.',
      year: 2024,
      citations: 156,
      relevance: 'Medium'
    }
  ];

  const methodologyBreakdown = [
    { category: 'Machine Learning', count: 18, percentage: 40 },
    { category: 'Deep Learning', count: 12, percentage: 27 },
    { category: 'Statistical Methods', count: 8, percentage: 18 },
    { category: 'Hybrid Approaches', count: 7, percentage: 15 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => onNavigate('output')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Evaluation & Analytics</h1>
                <p className="text-sm text-gray-600">{review?.topic || 'Research Analysis'}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <CardDescription>Total Papers</CardDescription>
              </div>
              <CardTitle className="text-3xl">{review?.papersAnalyzed || 45}</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Quote className="h-5 w-5 text-green-600" />
                <CardDescription>Total Citations</CardDescription>
              </div>
              <CardTitle className="text-3xl">{review?.totalCitations || 1247}</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-purple-600" />
                <CardDescription>Avg. Citations/Paper</CardDescription>
              </div>
              <CardTitle className="text-3xl">28</CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-600" />
                <CardDescription>Date Range</CardDescription>
              </div>
              <CardTitle className="text-3xl">2020-2025</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Papers by Year */}
          <Card>
            <CardHeader>
              <CardTitle>Papers by Publication Year</CardTitle>
              <CardDescription>Distribution of papers across years</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={papersByYear}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="papers" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Papers by Source */}
          <Card>
            <CardHeader>
              <CardTitle>Papers by Source</CardTitle>
              <CardDescription>Distribution across academic databases</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={papersBySource}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ source, count }) => `${source}: ${count}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {papersBySource.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Citation Trend */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Citation Trend Over Time</CardTitle>
            <CardDescription>Cumulative citations by year</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={citationTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="citations" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Methodology Breakdown */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Methodology Breakdown</CardTitle>
            <CardDescription>Research methodologies used in analyzed papers</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Count</TableHead>
                  <TableHead className="text-right">Percentage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {methodologyBreakdown.map((item) => (
                  <TableRow key={item.category}>
                    <TableCell className="font-medium">{item.category}</TableCell>
                    <TableCell className="text-right">{item.count}</TableCell>
                    <TableCell className="text-right">{item.percentage}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Top Cited Papers */}
        <Card>
          <CardHeader>
            <CardTitle>Top Cited Papers</CardTitle>
            <CardDescription>Most influential papers in the literature review</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Authors</TableHead>
                  <TableHead className="text-center">Year</TableHead>
                  <TableHead className="text-right">Citations</TableHead>
                  <TableHead className="text-center">Relevance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topCitedPapers.map((paper, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium max-w-md">{paper.title}</TableCell>
                    <TableCell className="text-sm text-gray-600">{paper.authors}</TableCell>
                    <TableCell className="text-center">{paper.year}</TableCell>
                    <TableCell className="text-right font-semibold">{paper.citations}</TableCell>
                    <TableCell className="text-center">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        paper.relevance === 'High' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {paper.relevance}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
