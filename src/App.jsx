import React, { useState, useEffect } from 'react';
import { Search, Plus, Trash2, Edit, MessageSquare, BarChart3, Filter, Tag, Calendar, User } from 'lucide-react';

const QATool = () => {
  const [questions, setQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState('questions');

  // 表单状态
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: 'general',
    tags: '',
    author: ''
  });

  const categories = [
    { value: 'general', label: '一般问题', color: 'bg-blue-100 text-blue-800' },
    { value: 'technical', label: '技术问题', color: 'bg-green-100 text-green-800' },
    { value: 'business', label: '商务问题', color: 'bg-purple-100 text-purple-800' },
    { value: 'support', label: '客户支持', color: 'bg-orange-100 text-orange-800' },
    { value: 'faq', label: '常见问题', color: 'bg-red-100 text-red-800' }
  ];

  // 初始化数据
  useEffect(() => {
    const sampleData = [
      {
        id: 1,
        question: "如何重置密码？",
        answer: "您可以通过点击登录页面的'忘记密码'链接来重置密码。系统会发送重置邮件到您的注册邮箱。",
        category: "support",
        tags: ["密码", "登录", "账户"],
        author: "客服团队",
        createdAt: new Date(2024, 7, 10),
        views: 45
      },
      {
        id: 2,
        question: "如何集成API？",
        answer: "我们提供RESTful API，您需要先获取API密钥，然后按照文档进行集成。支持GET、POST、PUT、DELETE等HTTP方法。",
        category: "technical",
        tags: ["API", "集成", "开发"],
        author: "技术团队",
        createdAt: new Date(2024, 7, 8),
        views: 23
      },
      {
        id: 3,
        question: "支持哪些支付方式？",
        answer: "我们支持信用卡、支付宝、微信支付、PayPal等多种支付方式。所有支付都经过加密处理，确保安全。",
        category: "business",
        tags: ["支付", "账单", "费用"],
        author: "商务团队",
        createdAt: new Date(2024, 7, 5),
        views: 67
      }
    ];
    setQuestions(sampleData);
  }, []);

  // 过滤和搜索
  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         q.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || q.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // 添加或更新问题
  const handleSubmit = (e) => {
    e.preventDefault();
    const newQuestion = {
      id: editingId || Date.now(),
      question: formData.question,
      answer: formData.answer,
      category: formData.category,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      author: formData.author || '匿名用户',
      createdAt: new Date(),
      views: 0
    };

    if (editingId) {
      setQuestions(questions.map(q => q.id === editingId ? {...newQuestion, createdAt: questions.find(q => q.id === editingId).createdAt} : q));
    } else {
      setQuestions([...questions, newQuestion]);
    }

    setFormData({ question: '', answer: '', category: 'general', tags: '', author: '' });
    setShowAddForm(false);
    setEditingId(null);
  };

  // 删除问题
  const handleDelete = (id) => {
    if (window.confirm('确定要删除这个问题吗？')) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  // 编辑问题
  const handleEdit = (question) => {
    setFormData({
      question: question.question,
      answer: question.answer,
      category: question.category,
      tags: question.tags.join(', '),
      author: question.author
    });
    setEditingId(question.id);
    setShowAddForm(true);
  };

  // 增加浏览量
  const incrementViews = (id) => {
    setQuestions(questions.map(q => 
      q.id === id ? {...q, views: q.views + 1} : q
    ));
  };

  // 统计数据
  const stats = {
    total: questions.length,
    byCategory: categories.map(cat => ({
      ...cat,
      count: questions.filter(q => q.category === cat.value).length
    })),
    totalViews: questions.reduce((sum, q) => sum + q.views, 0),
    recentQuestions: questions.filter(q => {
      const daysDiff = (new Date() - q.createdAt) / (1000 * 60 * 60 * 24);
      return daysDiff <= 7;
    }).length
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg">
        {/* 头部 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <MessageSquare className="w-8 h-8" />
            智能问答工具
          </h1>
          <p className="mt-2 text-blue-100">管理和组织您的知识库</p>
        </div>

        {/* 标签页导航 */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('questions')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'questions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline mr-2" />
              问题管理
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'analytics'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline mr-2" />
              数据统计
            </button>
          </nav>
        </div>

        {activeTab === 'questions' && (
          <div className="p-6">
            {/* 搜索和过滤 */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="搜索问题、答案或标签..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex gap-3">
                <select
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">所有分类</option>
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
                
                <button
                  onClick={() => setShowAddForm(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  添加问题
                </button>
              </div>
            </div>

            {/* 添加/编辑表单 */}
            {showAddForm && (
              <div className="mb-6 p-6 border border-gray-200 rounded-lg bg-gray-50">
                <h3 className="text-lg font-semibold mb-4">
                  {editingId ? '编辑问题' : '添加新问题'}
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">问题</label>
                    <input
                      type="text"
                      required
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={formData.question}
                      onChange={(e) => setFormData({...formData, question: e.target.value})}
                      placeholder="请输入问题..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">答案</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={formData.answer}
                      onChange={(e) => setFormData({...formData, answer: e.target.value})}
                      placeholder="请输入答案..."
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      >
                        {categories.map(cat => (
                          <option key={cat.value} value={cat.value}>{cat.label}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">标签</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={formData.tags}
                        onChange={(e) => setFormData({...formData, tags: e.target.value})}
                        placeholder="用逗号分隔多个标签"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">作者</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={formData.author}
                        onChange={(e) => setFormData({...formData, author: e.target.value})}
                        placeholder="作者姓名"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {editingId ? '更新' : '添加'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddForm(false);
                        setEditingId(null);
                        setFormData({ question: '', answer: '', category: 'general', tags: '', author: '' });
                      }}
                      className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      取消
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 问题列表 */}
            <div className="space-y-4">
              {filteredQuestions.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>没有找到相关问题</p>
                </div>
              ) : (
                filteredQuestions.map(question => {
                  const categoryInfo = categories.find(cat => cat.value === question.category);
                  return (
                    <div key={question.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 
                          className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-blue-600"
                          onClick={() => incrementViews(question.id)}
                        >
                          {question.question}
                        </h3>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(question)}
                            className="text-blue-600 hover:text-blue-800 p-1"
                            title="编辑"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(question.id)}
                            className="text-red-600 hover:text-red-800 p-1"
                            title="删除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-4 leading-relaxed">{question.answer}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryInfo?.color}`}>
                          {categoryInfo?.label}
                        </span>
                        
                        {question.tags.length > 0 && (
                          <div className="flex items-center gap-2">
                            <Tag className="w-3 h-3" />
                            <div className="flex gap-1 flex-wrap">
                              {question.tags.map((tag, index) => (
                                <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {question.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {question.createdAt.toLocaleDateString()}
                          </span>
                          <span>浏览: {question.views}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600">总问题数</p>
                    <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                  </div>
                  <MessageSquare className="w-8 h-8 text-blue-500" />
                </div>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600">总浏览量</p>
                    <p className="text-2xl font-bold text-green-900">{stats.totalViews}</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-green-500" />
                </div>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-600">近7天新增</p>
                    <p className="text-2xl font-bold text-purple-900">{stats.recentQuestions}</p>
                  </div>
                  <Calendar className="w-8 h-8 text-purple-500" />
                </div>
              </div>
              
              <div className="bg-orange-50 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">分类数量</p>
                    <p className="text-2xl font-bold text-orange-900">{categories.length}</p>
                  </div>
                  <Filter className="w-8 h-8 text-orange-500" />
                </div>
              </div>
            </div>

            {/* 分类统计 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">分类分布</h3>
              <div className="space-y-4">
                {stats.byCategory.map(category => (
                  <div key={category.value} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${category.color}`}>
                        {category.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${stats.total > 0 ? (category.count / stats.total) * 100 : 0}%`
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 min-w-[3rem] text-right">
                        {category.count} 个
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QATool;