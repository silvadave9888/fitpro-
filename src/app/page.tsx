"use client"

import { useState } from 'react'
import { Play, Apple, TrendingUp, Users, Award, Bell, Settings, User, Home, Dumbbell, Utensils, BarChart3, Heart, Clock, Target, Calendar, Star, Trophy, Zap, CheckCircle, Crown, CreditCard, Shield } from 'lucide-react'

export default function FitProApp() {
  const [activeTab, setActiveTab] = useState('home')
  const [selectedPlan, setSelectedPlan] = useState('free')
  const [userProfile, setUserProfile] = useState({
    name: 'João Silva',
    level: 'Intermediário',
    streak: 7,
    points: 1250,
    plan: 'free' // free, premium, pro
  })

  const subscriptionPlans = [
    {
      id: 'free',
      name: 'Gratuito',
      price: 'R$ 0',
      period: '/mês',
      color: 'from-gray-500 to-gray-600',
      icon: Shield,
      popular: false,
      features: [
        'Acesso a treinos básicos',
        'Plano alimentar simples',
        'Acompanhamento de progresso básico',
        'Comunidade FitPro+',
        'Suporte por email'
      ],
      limitations: [
        'Máximo 3 treinos por semana',
        'Receitas limitadas',
        'Sem personal trainer virtual'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 'R$ 29,90',
      period: '/mês',
      color: 'from-blue-500 to-blue-600',
      icon: Star,
      popular: true,
      features: [
        'Treinos ilimitados personalizados',
        'Planos alimentares detalhados',
        'Personal trainer virtual com IA',
        'Análise corporal avançada',
        'Receitas premium exclusivas',
        'Acompanhamento nutricional',
        'Suporte prioritário 24/7',
        'Sem anúncios'
      ],
      limitations: []
    },
    {
      id: 'pro',
      name: 'Professional',
      price: 'R$ 49,90',
      period: '/mês',
      color: 'from-purple-500 to-pink-500',
      icon: Crown,
      popular: false,
      features: [
        'Tudo do Premium +',
        'Consultoria com nutricionista real',
        'Personal trainer dedicado',
        'Planos para competições',
        'Análise biomecânica',
        'Suplementação personalizada',
        'Acesso antecipado a novos recursos',
        'Relatórios médicos detalhados',
        'Grupo VIP exclusivo'
      ],
      limitations: []
    }
  ]

  const workouts = [
    {
      id: 1,
      title: 'Treino HIIT - Queima Gordura',
      duration: '25 min',
      level: 'Intermediário',
      calories: '320 kcal',
      type: 'Cardio',
      premium: false,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Força - Membros Superiores',
      duration: '45 min',
      level: 'Avançado',
      calories: '280 kcal',
      type: 'Musculação',
      premium: true,
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Yoga Matinal',
      duration: '30 min',
      level: 'Iniciante',
      calories: '150 kcal',
      type: 'Flexibilidade',
      premium: false,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop'
    }
  ]

  const meals = [
    {
      id: 1,
      name: 'Café da Manhã Proteico',
      calories: '420 kcal',
      protein: '25g',
      carbs: '35g',
      fat: '18g',
      time: '08:00',
      premium: false,
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Almoço Balanceado',
      calories: '580 kcal',
      protein: '40g',
      carbs: '45g',
      fat: '22g',
      time: '12:30',
      premium: true,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Jantar Leve',
      calories: '380 kcal',
      protein: '30g',
      carbs: '25g',
      fat: '15g',
      time: '19:00',
      premium: false,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop'
    }
  ]

  const achievements = [
    { id: 1, title: '7 Dias Consecutivos', icon: Trophy, completed: true },
    { id: 2, title: 'Primeira Meta Alcançada', icon: Target, completed: true },
    { id: 3, title: '10 Treinos Completos', icon: Dumbbell, completed: false },
    { id: 4, title: 'Mestre da Nutrição', icon: Apple, completed: false }
  ]

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId)
    setUserProfile(prev => ({ ...prev, plan: planId }))
    // Aqui você integraria com um sistema de pagamento real
    alert(`Plano ${subscriptionPlans.find(p => p.id === planId)?.name} selecionado! Em um app real, isso redirecionaria para o pagamento.`)
  }

  const renderPlans = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Escolha seu Plano</h2>
        <p className="text-gray-600">Desbloqueie todo o potencial do FitPro+ com nossos planos premium</p>
      </div>

      {/* Plano atual do usuário */}
      {userProfile.plan !== 'free' && (
        <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">Plano Atual: {subscriptionPlans.find(p => p.id === userProfile.plan)?.name}</h3>
              <p className="text-green-100">Próxima cobrança em 23 dias</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{subscriptionPlans.find(p => p.id === userProfile.plan)?.price}</p>
              <p className="text-green-100">por mês</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => (
          <div key={plan.id} className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-2xl ${
            plan.popular ? 'border-blue-500 scale-105' : 'border-gray-200'
          } ${userProfile.plan === plan.id ? 'ring-4 ring-green-500 ring-opacity-50' : ''}`}>
            
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Mais Popular
                </span>
              </div>
            )}

            {userProfile.plan === plan.id && (
              <div className="absolute -top-4 right-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Ativo
                </span>
              </div>
            )}

            <div className="p-6">
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                {plan.limitations.map((limitation, index) => (
                  <div key={index} className="flex items-center gap-3 opacity-60">
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
                    <span className="text-sm text-gray-600">{limitation}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={userProfile.plan === plan.id}
                className={`w-full py-3 px-6 rounded-xl font-bold transition-all duration-300 ${
                  userProfile.plan === plan.id
                    ? 'bg-green-100 text-green-700 cursor-not-allowed'
                    : plan.popular
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-lg hover:scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {userProfile.plan === plan.id ? 'Plano Atual' : plan.id === 'free' ? 'Gratuito' : 'Assinar Agora'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Benefícios adicionais */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white mt-8">
        <h3 className="text-2xl font-bold mb-4 text-center">Por que escolher o FitPro+ Premium?</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Dumbbell className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-2">Treinos Personalizados</h4>
            <p className="text-purple-100 text-sm">IA avançada cria treinos únicos baseados no seu perfil e objetivos</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Apple className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-2">Nutrição Inteligente</h4>
            <p className="text-purple-100 text-sm">Planos alimentares que se adaptam ao seu estilo de vida e preferências</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-bold mb-2">Suporte 24/7</h4>
            <p className="text-purple-100 text-sm">Nossa equipe de especialistas está sempre disponível para ajudar</p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h3 className="text-xl font-bold mb-4">Perguntas Frequentes</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Posso cancelar a qualquer momento?</h4>
            <p className="text-gray-600 text-sm">Sim! Você pode cancelar sua assinatura a qualquer momento sem taxas adicionais.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Como funciona o período de teste?</h4>
            <p className="text-gray-600 text-sm">Oferecemos 7 dias grátis para você experimentar todos os recursos premium.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Posso mudar de plano depois?</h4>
            <p className="text-gray-600 text-sm">Claro! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento.</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderHome = () => (
    <div className="space-y-6">
      {/* Header com saudação */}
      <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Olá, {userProfile.name}! 👋</h2>
            <p className="text-blue-100 mt-1">Você está a um treino de distância do seu melhor corpo!</p>
            {userProfile.plan !== 'free' && (
              <div className="flex items-center gap-2 mt-2">
                <Crown className="w-4 h-4" />
                <span className="text-sm font-medium">Membro {subscriptionPlans.find(p => p.id === userProfile.plan)?.name}</span>
              </div>
            )}
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5" />
              <span className="font-bold">{userProfile.streak} dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              <span className="font-bold">{userProfile.points} pts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade banner para usuários gratuitos */}
      {userProfile.plan === 'free' && (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">Desbloqueie seu Potencial! 🚀</h3>
              <p className="text-purple-100">Acesse treinos ilimitados e nutrição personalizada</p>
            </div>
            <button
              onClick={() => setActiveTab('plans')}
              className="bg-white text-purple-600 px-6 py-2 rounded-xl font-bold hover:shadow-lg transition-all"
            >
              Ver Planos
            </button>
          </div>
        </div>
      )}

      {/* Stats rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Heart className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Peso Atual</p>
              <p className="font-bold text-lg">72.5 kg</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Meta</p>
              <p className="font-bold text-lg">70.0 kg</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Zap className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Calorias</p>
              <p className="font-bold text-lg">1,850</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Treinos</p>
              <p className="font-bold text-lg">24</p>
            </div>
          </div>
        </div>
      </div>

      {/* Próximo treino */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Calendar className="w-6 h-6 text-blue-600" />
          Próximo Treino
        </h3>
        <div className="flex items-center gap-4">
          <img 
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop" 
            alt="Treino HIIT"
            className="w-20 h-20 rounded-xl object-cover"
          />
          <div className="flex-1">
            <h4 className="font-bold text-lg">Treino HIIT - Queima Gordura</h4>
            <p className="text-gray-600">25 min • Intermediário • 320 kcal</p>
            <p className="text-sm text-green-600 font-medium mt-1">Agendado para hoje às 18:00</p>
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center gap-2">
            <Play className="w-5 h-5" />
            Iniciar
          </button>
        </div>
      </div>

      {/* Conquistas recentes */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-600" />
          Conquistas
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className={`p-4 rounded-xl border-2 transition-all ${
              achievement.completed 
                ? 'border-yellow-200 bg-yellow-50' 
                : 'border-gray-200 bg-gray-50'
            }`}>
              <achievement.icon className={`w-8 h-8 mx-auto mb-2 ${
                achievement.completed ? 'text-yellow-600' : 'text-gray-400'
              }`} />
              <p className={`text-sm text-center font-medium ${
                achievement.completed ? 'text-yellow-800' : 'text-gray-600'
              }`}>
                {achievement.title}
              </p>
              {achievement.completed && (
                <CheckCircle className="w-4 h-4 text-green-600 mx-auto mt-1" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderWorkouts = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Treinos Personalizados</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">Todos</button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">Casa</button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">Academia</button>
        </div>
      </div>

      <div className="grid gap-6">
        {workouts.map((workout) => (
          <div key={workout.id} className="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className="flex">
              <div className="relative">
                <img 
                  src={workout.image} 
                  alt={workout.title}
                  className="w-32 h-32 object-cover"
                />
                {workout.premium && userProfile.plan === 'free' && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Crown className="w-8 h-8 text-yellow-400" />
                  </div>
                )}
              </div>
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold">{workout.title}</h3>
                      {workout.premium && (
                        <Crown className="w-5 h-5 text-yellow-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {workout.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-4 h-4" />
                        {workout.level}
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap className="w-4 h-4" />
                        {workout.calories}
                      </span>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {workout.type}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full border-2 border-white"></div>
                      <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 rounded-full border-2 border-white"></div>
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full border-2 border-white"></div>
                    </div>
                    <span className="text-sm text-gray-600">+2.1k participantes</span>
                  </div>
                  {workout.premium && userProfile.plan === 'free' ? (
                    <button 
                      onClick={() => setActiveTab('plans')}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Crown className="w-4 h-4" />
                      Upgrade
                    </button>
                  ) : (
                    <button className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                      <Play className="w-4 h-4" />
                      Iniciar Treino
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderNutrition = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Plano Alimentar</h2>
        <div className="text-right">
          <p className="text-sm text-gray-600">Meta diária</p>
          <p className="font-bold text-lg">1,850 kcal</p>
        </div>
      </div>

      {/* Progresso calórico */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Progresso do Dia</h3>
          <span className="text-2xl font-bold">1,380 / 1,850</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3 mb-4">
          <div className="bg-white h-3 rounded-full" style={{width: '74.6%'}}></div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-green-100 text-sm">Proteína</p>
            <p className="font-bold">95g / 120g</p>
          </div>
          <div>
            <p className="text-green-100 text-sm">Carboidrato</p>
            <p className="font-bold">105g / 150g</p>
          </div>
          <div>
            <p className="text-green-100 text-sm">Gordura</p>
            <p className="font-bold">55g / 70g</p>
          </div>
        </div>
      </div>

      {/* Refeições do dia */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold">Refeições de Hoje</h3>
        {meals.map((meal) => (
          <div key={meal.id} className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="flex">
              <div className="relative">
                <img 
                  src={meal.image} 
                  alt={meal.name}
                  className="w-24 h-24 object-cover"
                />
                {meal.premium && userProfile.plan === 'free' && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-yellow-400" />
                  </div>
                )}
              </div>
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-lg">{meal.name}</h4>
                      {meal.premium && (
                        <Crown className="w-4 h-4 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{meal.time}</p>
                  </div>
                  <span className="text-lg font-bold text-green-600">{meal.calories}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>Proteína: {meal.protein}</span>
                  <span>Carbs: {meal.carbs}</span>
                  <span>Gordura: {meal.fat}</span>
                </div>
              </div>
              <div className="p-4 flex items-center">
                {meal.premium && userProfile.plan === 'free' ? (
                  <button 
                    onClick={() => setActiveTab('plans')}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2"
                  >
                    <Crown className="w-4 h-4" />
                    Premium
                  </button>
                ) : (
                  <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium hover:bg-green-200 transition-colors">
                    Ver Receita
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dicas nutricionais */}
      <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
          <Apple className="w-6 h-6" />
          Dica do Nutricionista
          {userProfile.plan !== 'free' && <Crown className="w-5 h-5 text-yellow-500" />}
        </h3>
        <p className="text-blue-800">
          {userProfile.plan === 'free' 
            ? 'Lembre-se de se hidratar! Beba pelo menos 2 litros de água hoje.'
            : 'Baseado no seu perfil, recomendamos aumentar a ingestão de proteína no café da manhã para otimizar a síntese proteica. Considere adicionar 20g de whey protein ao seu shake matinal.'
          }
        </p>
        {userProfile.plan === 'free' && (
          <button 
            onClick={() => setActiveTab('plans')}
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Dicas Personalizadas Premium
          </button>
        )}
      </div>
    </div>
  )

  const renderProgress = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Seu Progresso</h2>

      {/* Gráfico de peso */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-green-600" />
          Evolução do Peso
          {userProfile.plan !== 'free' && <Crown className="w-5 h-5 text-yellow-500" />}
        </h3>
        <div className="h-48 bg-gradient-to-t from-green-50 to-transparent rounded-xl flex items-end justify-between p-4">
          <div className="flex flex-col items-center">
            <div className="w-4 bg-green-500 rounded-t" style={{height: '60%'}}></div>
            <span className="text-xs mt-2">Sem 1</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-4 bg-green-500 rounded-t" style={{height: '65%'}}></div>
            <span className="text-xs mt-2">Sem 2</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-4 bg-green-500 rounded-t" style={{height: '70%'}}></div>
            <span className="text-xs mt-2">Sem 3</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-4 bg-green-500 rounded-t" style={{height: '75%'}}></div>
            <span className="text-xs mt-2">Sem 4</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-4 bg-blue-500 rounded-t" style={{height: '80%'}}></div>
            <span className="text-xs mt-2">Atual</span>
          </div>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>75.2 kg</span>
          <span>72.5 kg</span>
        </div>
      </div>

      {/* Estatísticas gerais */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border">
          <h3 className="text-lg font-bold mb-4">Estatísticas do Mês</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Treinos Completos</span>
              <span className="font-bold text-xl">24</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Calorias Queimadas</span>
              <span className="font-bold text-xl">6,840</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tempo Total</span>
              <span className="font-bold text-xl">12h 30min</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Sequência Atual</span>
              <span className="font-bold text-xl text-green-600">7 dias</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border">
          <h3 className="text-lg font-bold mb-4">Metas Alcançadas</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <span>Perder 2kg em 1 mês</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <span>Treinar 20 dias no mês</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-yellow-600" />
              <span>Ganhar 2kg de massa magra</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-yellow-600" />
              <span>Correr 5km em 25min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback motivacional */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
        <h3 className="text-xl font-bold mb-2">Parabéns! 🎉</h3>
        <p className="text-purple-100 mb-4">
          Você está no caminho certo! Perdeu 2.7kg nas últimas 4 semanas e manteve uma sequência incrível de 7 dias.
        </p>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          <span className="font-medium">Continue assim e alcance sua meta ainda mais rápido!</span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-xl flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                FitPro+
              </h1>
              {userProfile.plan !== 'free' && (
                <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">
                  <Crown className="w-3 h-3" />
                  {subscriptionPlans.find(p => p.id === userProfile.plan)?.name}
                </div>
              )}
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-6 h-6 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 bg-white p-2 rounded-2xl shadow-sm border overflow-x-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
              activeTab === 'home'
                ? 'bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="hidden sm:inline">Início</span>
          </button>
          <button
            onClick={() => setActiveTab('workouts')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
              activeTab === 'workouts'
                ? 'bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Dumbbell className="w-5 h-5" />
            <span className="hidden sm:inline">Treinos</span>
          </button>
          <button
            onClick={() => setActiveTab('nutrition')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
              activeTab === 'nutrition'
                ? 'bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Utensils className="w-5 h-5" />
            <span className="hidden sm:inline">Nutrição</span>
          </button>
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
              activeTab === 'progress'
                ? 'bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="hidden sm:inline">Progresso</span>
          </button>
          <button
            onClick={() => setActiveTab('plans')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all whitespace-nowrap ${
              activeTab === 'plans'
                ? 'bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span className="hidden sm:inline">Planos</span>
          </button>
        </div>

        {/* Content */}
        <main>
          {activeTab === 'home' && renderHome()}
          {activeTab === 'workouts' && renderWorkouts()}
          {activeTab === 'nutrition' && renderNutrition()}
          {activeTab === 'progress' && renderProgress()}
          {activeTab === 'plans' && renderPlans()}
        </main>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  )
}

function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  )
}