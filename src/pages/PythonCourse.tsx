import { Book, Code, Database, Package, FileText, Shield, Home, Code2, BarChart3, Brain, Server, FileCog, Network } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PythonCourse() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm py-8">
        <div className="container mx-auto px-4">
          <div className="flex justify-start mb-4">
            <Link to="/" className="flex items-center text-indigo-500 hover:text-indigo-700">
              <Home className="mr-2" />
              返回主页
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-indigo-600 text-center">Python基础课程</h1>
          <p className="text-gray-600 text-center mt-2">基础编程素养</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Course Overview */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Book className="mr-2 text-indigo-500" />
              课程概述
            </h2>
            <p className="text-gray-600">
              本课程旨在培养基础编程素养，通过系统学习Python编程语言的核心概念和实践技能，为后续的商务数据分析与应用打下坚实的基础。
              课程内容遵循清晰的学习路径：编程语法基础 → 数据分析核心库 → 结合真实数据源的项目实践，并在此过程中渗透数据思维和初步的AI应用意识。
            </p>
          </div>
        </section>

        {/* Core Programming Foundation */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Code className="mr-2 text-indigo-500" />
            一、核心编程基础：构建坚实的语法与思维根基
          </h2>
          <p className="text-gray-600 mb-6">
            这是所有Python学习的起点，目标是掌握用计算机解决问题的基本逻辑。
          </p>
          
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Code2 className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">基础语法与数据类型</h3>
              </div>
              <p className="text-gray-600 mb-4">
                从变量、字符串、整数、浮点数等基本数据类型开始，掌握运算符和表达式。这是理解数据如何被程序存储和处理的第一步。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>变量与赋值</li>
                <li>基本数据类型（字符串、整数、浮点数、布尔值）</li>
                <li>运算符与表达式</li>
                <li>类型转换</li>
                <li>基本输入输出</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Server className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">程序流程控制</h3>
              </div>
              <p className="text-gray-600 mb-4">
                深入学习顺序、分支（if-else）和循环（for、while）结构。这是实现自动化数据处理和逻辑判断的关键，例如，使用循环遍历大量数据条目。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>顺序结构</li>
                <li>分支结构（if-else语句）</li>
                <li>循环结构（for循环、while循环）</li>
                <li>循环控制（break、continue、pass）</li>
                <li>综合案例练习</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Package className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">函数与模块化编程</h3>
              </div>
              <p className="text-gray-600 mb-4">
                学习如何定义和调用函数，理解参数传递和返回值。模块化思想能让你将复杂的数据分析任务分解为可重用的小功能，提高代码效率和可维护性。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>函数定义与调用</li>
                <li>参数传递（位置参数、关键字参数、默认参数）</li>
                <li>返回值</li>
                <li>作用域</li>
                <li>模块导入与使用</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Database className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">组合数据类型</h3>
              </div>
              <p className="text-gray-600 mb-4">
                重点掌握列表、元组、字典和集合。这些数据结构是承载和操作商务数据（如客户列表、销售记录、产品字典）的核心容器。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>列表（List）</li>
                <li>元组（Tuple）</li>
                <li>字典（Dictionary）</li>
                <li>集合（Set）</li>
                <li>字符串操作</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <FileText className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">文件操作</h3>
              </div>
              <p className="text-gray-600 mb-4">
                学习如何从本地文件（如CSV、Excel）中读取数据，以及将处理结果写入文件。这是连接Python程序与外部数据源的必备技能。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>文件的打开与关闭</li>
                <li>文件读取与写入</li>
                <li>上下文管理器（with语句）</li>
                <li>异常类型与捕获</li>
                <li>try-except-finally结构</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Data Analysis Extension */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <BarChart3 className="mr-2 text-indigo-500" />
            二、面向数据分析的核心扩展：从编程到数据处理
          </h2>
          <p className="text-gray-600 mb-6">
            在掌握基础后，应立即转向数据分析专用的库和技能，这是你专业的直接应用。
          </p>
          
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <FileCog className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">科学计算与数据处理库</h3>
              </div>
              <p className="text-gray-600 mb-4">
                这是Python在数据分析领域强大的关键。必须学习 NumPy（用于高效的数值计算）和 pandas（用于数据清洗、处理、分析的核心工具，其DataFrame和Series是处理表格数据的标准结构）。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>NumPy基础（数组创建、操作、数学函数）</li>
                <li>Pandas基础（Series、DataFrame）</li>
                <li>数据选择与过滤</li>
                <li>数据分组与聚合</li>
                <li>数据合并与连接</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <BarChart3 className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">数据可视化</h3>
              </div>
              <p className="text-gray-600 mb-4">
                学习使用 Matplotlib 等库进行基础绘图，并掌握pandas内置的作图功能。将分析结果转化为直观的图表，是商务汇报和数据洞察的重要环节。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>Matplotlib基础</li>
                <li>折线图、柱状图、饼图</li>
                <li>散点图与热力图</li>
                <li>Pandas内置可视化</li>
                <li>图表美化与导出</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Network className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">数据获取</h3>
              </div>
              <p className="text-gray-600 mb-4">
                不仅限于本地文件，还需学习通过网络爬虫技术（使用如Requests、BeautifulSoup库）从网页获取数据。这在收集市场信息、竞品数据时非常有用。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>Requests库基础</li>
                <li>BeautifulSoup库使用</li>
                <li>HTML解析与数据提取</li>
                <li>数据存储</li>
                <li>爬虫伦理与法律注意事项</li>
              </ul>
            </div>
          </div>
        </section>

        {/* AI Integration */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Brain className="mr-2 text-indigo-500" />
            三、融入人工智能时代的新要求
          </h2>
          <p className="text-gray-600 mb-6">
            当前，AI技术正深刻改变各行业，Python基础课程也应体现这一趋势。
          </p>
          
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Brain className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">引入AI元素与案例</h3>
              </div>
              <p className="text-gray-600 mb-4">
                课程改革方向之一是将AI元素融入教学体系。例如，在学习函数和库时，可以引入简单的文本分析（如使用jieba分词、生成词云图）或基于现有库的简单预测模型案例，让你直观感受Python在智能分析中的应用。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>文本分析基础</li>
                <li>词云图生成</li>
                <li>简单预测模型</li>
                <li>AI库介绍（如scikit-learn）</li>
                <li>AI应用案例分析</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Code2 className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">强调实践与项目驱动</h3>
              </div>
              <p className="text-gray-600 mb-4">
                传统的“一刀切”教学已不适应需求。学习应通过渐进式项目进行，从解决简单计算问题，到完成一个完整的数据分析小项目（如对某类财经数据进行清洗、分析和可视化报告）。这能有效培养解决实际商务问题的能力。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>小型计算问题</li>
                <li>数据处理练习</li>
                <li>综合数据分析项目</li>
                <li>项目汇报与展示</li>
                <li>代码版本控制（Git基础）</li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Brain className="text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">利用智能化学习工具</h3>
              </div>
              <p className="text-gray-600 mb-4">
                可以探索借助大语言模型（AI）作为编程学习的辅助工具。它们能提供实时反馈、解答疑问，帮助理解复杂概念，从而提升自主学习效率。
              </p>
              <ul className="text-gray-600 ml-8 list-disc space-y-2">
                <li>AI辅助编程工具介绍</li>
                <li>代码调试与优化</li>
                <li>概念理解与学习</li>
                <li>学习资源推荐</li>
                <li>自主学习策略</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mt-16">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Book className="mr-2 text-indigo-500" />
              总结与建议
            </h2>
            <p className="text-gray-600 mb-4">
              对你而言，一个符合时代发展的Python基础课程，其内容应是一条清晰的路径：编程语法基础 → 数据分析核心库（pandas/NumPy/Matplotlib）→ 结合真实数据源的项目实践，并在此过程中渗透数据思维和初步的AI应用意识。
            </p>
            <p className="text-gray-600">
              高职教育的Python课程改革正朝着成果导向（OBE）、强化实践能力的方向发展。因此，你在学习时，务必多写代码、多练项目，将每个语法点都尝试用于操作和分析数据，这才是将Python基础转化为商务数据分析能力的关键。
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2026 LYT个人主页</p>
        </div>
      </footer>
    </div>
  );
}