import { Music, Palette, GraduationCap, MapPin, School } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-indigo-600 text-center">LYT</h1>
          <p className="text-gray-600 text-center mt-2">个人主页</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Basic Information */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <MapPin className="mr-2 text-blue-500" />
            基本信息
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-6 md:mb-0 md:mr-8">
                <img 
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sanrio%20Piano%20character%20cute%20clear%20high%20quality&image_size=square"
                  alt="Piano" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-semibold text-gray-800">LYT</h3>
                <p className="text-gray-600 mt-2">来自深圳</p>
                <p className="text-gray-600 mt-1">广东科学技术职业学校商学院</p>
              </div>
            </div>
          </div>
        </section>

        {/* Hobbies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Palette className="mr-2 text-indigo-500" />
            爱好
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Music className="text-indigo-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-800">音乐</h3>
              </div>
              <p className="text-gray-600">喜欢听歌和唱歌，享受音乐带来的快乐和放松。特别喜欢流行音乐风格R&B。</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Palette className="text-indigo-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-800">颜色偏好</h3>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-indigo-600 mr-3"></div>
                <p className="text-gray-600">喜欢星空蓝，代表宁静和智慧。</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Palette className="text-indigo-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-800">手工</h3>
              </div>
              <p className="text-gray-600">喜欢石塑黏土编织等手工活动，享受创作的乐趣。</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <MapPin className="text-indigo-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-800">旅游</h3>
              </div>
              <p className="text-gray-600">喜欢旅游，去过成都、桂林、厦门等地方，体验不同的风土人情。</p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <GraduationCap className="mr-2 text-indigo-500" />
            学习模块
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-6">
              <div className="flex items-center mb-2">
                <School className="text-indigo-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-800">专业</h3>
              </div>
              <p className="text-gray-600 ml-8">商务数据分析与应用</p>
            </div>
            <div>
              <div className="flex items-center mb-2">
                <GraduationCap className="text-indigo-500 mr-3" />
                <h3 className="text-lg font-semibold text-gray-800">课程</h3>
              </div>
              <ul className="text-gray-600 ml-8 list-disc">
                <li className="mb-1">
                  <Link to="/python-course" className="text-indigo-500 hover:text-indigo-700 hover:underline">
                    Python基础
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2026 LYT个人主页</p>
        </div>
      </footer>
    </div>
  );
}