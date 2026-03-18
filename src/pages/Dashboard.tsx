import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  BarChart3, 
  FileText, 
  Plus, 
  Calendar,
  TrendingUp,
  Award,
  Clock
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    {
      name: 'Nova utakmica',
      description: 'Započnite unos podataka o novoj utakmici',
      icon: Plus,
      href: '/match-input',
      color: 'bg-blue-500',
      textColor: 'text-blue-500'
    },
    {
      name: 'Upravljanje igračima',
      description: 'Dodajte, uredite ili uklonite igrače',
      icon: Users,
      href: '/players',
      color: 'bg-green-500',
      textColor: 'text-green-500'
    },
    {
      name: 'Statistika',
      description: 'Pregledajte detaljne statistike igrača i momčadi',
      icon: BarChart3,
      href: '/statistics',
      color: 'bg-purple-500',
      textColor: 'text-purple-500'
    },
    {
      name: 'Dokumenti',
      description: 'Upravljajte dokumentima i izvještajima',
      icon: FileText,
      href: '/documents',
      color: 'bg-orange-500',
      textColor: 'text-orange-500'
    }
  ];

  const stats = [
    {
      name: 'Ukupno igrača',
      value: '24',
      icon: Users,
      change: '+2',
      changeType: 'positive'
    },
    {
      name: 'Utakmice ove sezone',
      value: '18',
      icon: Calendar,
      change: '+3',
      changeType: 'positive'
    },
    {
      name: 'Prosječni golovi/utakmici',
      value: '4.2',
      icon: TrendingUp,
      change: '+0.3',
      changeType: 'positive'
    },
    {
      name: 'Najbolji strijelac',
      value: 'Marko Kovač',
      icon: Award,
      change: '12 golova',
      changeType: 'neutral'
    },
    {
      name: 'Najbolji asistent',
      value: 'Ivan Horvat',
      icon: Award,
      change: '8 asistencija',
      changeType: 'neutral'
    },
    {
      name: 'Oduzete lopte',
      value: '156',
      icon: TrendingUp,
      change: '+12',
      changeType: 'positive'
    },
    {
      name: 'Točnost dodavanja',
      value: '78%',
      icon: TrendingUp,
      change: '+2%',
      changeType: 'positive'
    },
    {
      name: 'Izboreni prekršaji',
      value: '45',
      icon: TrendingUp,
      change: '+5',
      changeType: 'positive'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Dobrodošli, {user?.username}!
            </h1>
            <p className="text-gray-600 mt-1">
              Evo pregleda vaše futsal momčadi i ključnih statistika
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Momčad</p>
            <p className="text-lg font-semibold text-primary-600">{user?.team}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-2 rounded-lg bg-blue-100">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4">
                <span className={`text-sm ${
                  stat.changeType === 'positive' ? 'text-green-600' : 
                  stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Brze akcije</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.name}
                onClick={() => navigate(action.href)}
                className="text-left p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all duration-200 group"
              >
                <div className={`p-2 rounded-lg ${action.color} bg-opacity-10 w-fit mb-3 group-hover:bg-opacity-20 transition-colors`}>
                  <Icon className={`h-6 w-6 ${action.textColor}`} />
                </div>
                <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                  {action.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {action.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Nedavne aktivnosti</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-green-100 rounded-lg">
              <Plus className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Nova utakmica dodana</p>
              <p className="text-xs text-gray-500">Dinamo Zagreb vs Hajduk Split</p>
            </div>
            <span className="text-xs text-gray-400">2 sata</span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Novi igrač dodan</p>
              <p className="text-xs text-gray-500">Ivan Horvat - broj 10</p>
            </div>
            <span className="text-xs text-gray-400">1 dan</span>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BarChart3 className="h-4 w-4 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Statistika ažurirana</p>
              <p className="text-xs text-gray-500">Utakmica: Dinamo vs Rijeka</p>
            </div>
            <span className="text-xs text-gray-400">3 dana</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

