import { Link } from 'react-router-dom';
import { Camera, Video, Sparkles, Target, Zap, Shield, CheckCircle, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Target,
      value: '80+',
      label: 'Object Categories',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      value: 'Real-time',
      label: 'Processing',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      value: 'High',
      label: 'Accuracy',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="py-12 px-4">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-3 bg-slate-800/50 backdrop-blur-sm rounded-2xl px-8 py-4 border border-slate-700/50 mb-6">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent mb-2">
              AI Vision Suite
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl">
              Advanced object detection powered by TensorFlow.js and COCO-SSD model
            </p>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
        {/* Image Detection Card */}
        <div className="group relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/30">
              <Camera className="w-10 h-10 text-purple-400" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Image Detection
            </h3>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Upload any image and detect multiple objects with bounding boxes, 
              confidence scores, and interactive analysis.
            </p>
            <ul className="text-slate-300 mb-8 space-y-3">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <span>Support for 80+ object categories</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <span>High accuracy detection with confidence scores</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <span>Interactive hover effects and detailed analysis</span>
              </li>
            </ul>
            <Link
              to="/image-detection"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl group/btn"
            >
              Try Image Detection
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Webcam Detection Card */}
        <div className="group relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/30">
              <Video className="w-10 h-10 text-blue-400" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Live Webcam Detection
            </h3>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Real-time object detection using your webcam with live tracking, 
              event monitoring, and instant feedback.
            </p>
            <ul className="text-slate-300 mb-8 space-y-3">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>Real-time detection and tracking</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>Multiple people and object tracking</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>Event monitoring with instant alerts</span>
              </li>
            </ul>
            <Link
              to="/webcam-detection"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl group/btn"
            >
              Try Webcam Detection
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 max-w-6xl mx-auto border border-slate-700/50 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${feature.color} rounded-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <div className={`text-4xl font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent mb-2`}>
                  {feature.value}
                </div>
                <div className="text-slate-400 text-lg font-semibold">
                  {feature.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-8 border-t border-slate-700/50">
          <div className="text-center">
            <p className="text-slate-400 text-lg">
              Built with modern web technologies for seamless performance and accuracy
            </p>
            <div className="flex justify-center gap-6 mt-4">
              <span className="text-cyan-400 font-semibold">TensorFlow.js</span>
              <span className="text-purple-400 font-semibold">COCO-SSD</span>
              <span className="text-green-400 font-semibold">React</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-12">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700/50 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to explore AI vision?
          </h2>
          <p className="text-slate-400 text-lg mb-6">
            Choose your preferred detection method and start analyzing objects with AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/image-detection"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl"
            >
              <Camera className="w-5 h-5" />
              Start with Images
            </Link>
            <Link
              to="/webcam-detection"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-xl transition-all font-semibold shadow-lg hover:shadow-xl"
            >
              <Video className="w-5 h-5" />
              Try Live Webcam
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;