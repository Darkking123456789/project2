import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { ArrowLeft, Download, TrendingUp, Award, Target, AlertTriangle } from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext';

interface FormData {
  cgpa: string;
  branch: string;
  skills: string[];
  profileImage: string;
  resumeName: string;
}

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode } = useDarkMode();
  const formData = location.state?.formData as FormData;

  if (!formData) {
    navigate('/input');
    return null;
  }

  const careerData = {
    recommendedCareer: 'Full Stack Developer',
    matchPercentage: 87,
    description:
      'Based on your profile, academic background, and skill set, you are an excellent fit for a Full Stack Developer role. This career path aligns well with your technical skills and educational background.',
    salaryRange: '$70,000 - $120,000',
    growthRate: '+23% (Next 5 years)',
  };

  const compatibilityData = [
    { skill: 'Technical', value: 90 },
    { skill: 'Communication', value: 75 },
    { skill: 'Problem Solving', value: 88 },
    { skill: 'Creativity', value: 80 },
    { skill: 'Leadership', value: 70 },
    { skill: 'Teamwork', value: 85 },
  ];

  const skillGapData = [
    { skill: 'React.js', current: 80, required: 90 },
    { skill: 'Node.js', current: 70, required: 85 },
    { skill: 'Database', current: 75, required: 80 },
    { skill: 'Cloud', current: 50, required: 75 },
    { skill: 'DevOps', current: 40, required: 70 },
  ];

  const recommendedSkills = [
    'Docker & Kubernetes',
    'AWS/Azure Cloud Services',
    'CI/CD Pipeline',
    'Microservices Architecture',
    'GraphQL',
  ];

  const careerAlternatives = [
    { title: 'Backend Developer', match: 82 },
    { title: 'Frontend Developer', match: 80 },
    { title: 'DevOps Engineer', match: 75 },
  ];

  const handleDownloadReport = () => {
    alert('Report download functionality would be implemented here');
  };

  const getColor = (value: number) => {
    if (value >= 80) return '#10b981';
    if (value >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => navigate('/input')}
            className="mb-6 flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Input
          </button>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8">
              <div className="flex items-center mb-4 md:mb-0">
                {formData.profileImage && (
                  <img
                    src={formData.profileImage}
                    alt="Profile"
                    className="w-20 h-20 rounded-full object-cover border-4 border-blue-500 mr-6"
                  />
                )}
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Your Career Analysis
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    {formData.branch} • CGPA: {formData.cgpa}
                  </p>
                </div>
              </div>
              <button
                onClick={handleDownloadReport}
                className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Report
              </button>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <Award className="w-8 h-8 mr-3" />
                    <h2 className="text-3xl font-bold">Recommended Career</h2>
                  </div>
                  <h3 className="text-4xl font-bold mb-4">{careerData.recommendedCareer}</h3>
                  <p className="text-lg opacity-90 mb-4">{careerData.description}</p>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                      <p className="text-sm opacity-80">Salary Range</p>
                      <p className="font-semibold">{careerData.salaryRange}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                      <p className="text-sm opacity-80">Growth Rate</p>
                      <p className="font-semibold">{careerData.growthRate}</p>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:flex flex-col items-center">
                  <div className="relative w-40 h-40">
                    <svg className="transform -rotate-90 w-40 h-40">
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="white"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 70}`}
                        strokeDashoffset={`${2 * Math.PI * 70 * (1 - careerData.matchPercentage / 100)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-5xl font-bold">{careerData.matchPercentage}%</p>
                        <p className="text-sm opacity-80">Match</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <div className="flex items-center mb-6">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Career Compatibility
                  </h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={compatibilityData}>
                    <PolarGrid stroke={darkMode ? '#4B5563' : '#E5E7EB'} />
                    <PolarAngleAxis
                      dataKey="skill"
                      tick={{ fill: darkMode ? '#D1D5DB' : '#374151', fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fill: darkMode ? '#D1D5DB' : '#374151' }}
                    />
                    <Radar
                      name="Compatibility"
                      dataKey="value"
                      stroke="#8B5CF6"
                      fill="#8B5CF6"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <div className="flex items-center mb-6">
                  <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Skill Gap Analysis
                  </h3>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={skillGapData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={darkMode ? '#4B5563' : '#E5E7EB'}
                    />
                    <XAxis
                      dataKey="skill"
                      tick={{ fill: darkMode ? '#D1D5DB' : '#374151', fontSize: 12 }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: darkMode ? '#D1D5DB' : '#374151' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
                        border: 'none',
                        borderRadius: '8px',
                        color: darkMode ? '#FFFFFF' : '#000000',
                      }}
                    />
                    <Bar dataKey="current" fill="#3B82F6" name="Current Level" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="required" fill="#8B5CF6" name="Required Level" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Recommended Skills to Learn
                  </h3>
                </div>
                <div className="space-y-3">
                  {recommendedSkills.map((skill, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center bg-white dark:bg-gray-600 rounded-lg p-3"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                        {index + 1}
                      </div>
                      <span className="text-gray-900 dark:text-white font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Alternative Career Paths
                </h3>
                <div className="space-y-4">
                  {careerAlternatives.map((career, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white dark:bg-gray-600 rounded-lg p-4"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {career.title}
                        </h4>
                        <span
                          className="text-sm font-bold px-3 py-1 rounded-full"
                          style={{
                            backgroundColor: `${getColor(career.match)}20`,
                            color: getColor(career.match),
                          }}
                        >
                          {career.match}% Match
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${career.match}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          className="h-2 rounded-full"
                          style={{ backgroundColor: getColor(career.match) }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Your Current Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full text-sm font-medium shadow-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Results;
