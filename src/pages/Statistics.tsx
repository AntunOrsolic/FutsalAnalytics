import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Shield, 
  Calendar,
  Download,
  Filter
} from 'lucide-react';

interface PlayerStats {
  id: string;
  name: string;
  number: string;
  position: string;
  matches: number;
  minutes: number;
  goals: number;
  assists: number;
  shotsOnTarget: number;
  blockedShots: number;
  corners: number;
  goalkeeperSaves: number;
  penaltySaves: number;
  freeKickSaves: number;
  yellowCards: number;
  redCards: number;
  fouls: number;
  freeKickGoals: number;
  penaltyGoals: number;
  freeKickGoalsAgainst: number;
  penaltyGoalsAgainst: number;
  // Nove funkcionalnosti
  ballRecoveries: number;
  accuratePasses: number;
  inaccuratePasses: number;
  ballsLost: number;
  foulsWon: number;
  goalsConceded: number;
}

const Statistics: React.FC = () => {
  const [selectedSeason, setSelectedSeason] = useState('2023-24');
  const [selectedMatch, setSelectedMatch] = useState('all');
  const [comparisonMode, setComparisonMode] = useState(false);
  const [selectedPlayer1, setSelectedPlayer1] = useState<string>('');
  const [selectedPlayer2, setSelectedPlayer2] = useState<string>('');

  const mockPlayerStats: PlayerStats[] = [
    {
      id: '1',
      name: 'Marko Kovač',
      number: '10',
      position: 'igrač',
      matches: 18,
      minutes: 1620,
      goals: 12,
      assists: 8,
      shotsOnTarget: 45,
      blockedShots: 12,
      corners: 23,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      yellowCards: 3,
      redCards: 0,
      fouls: 15,
      freeKickGoals: 2,
      penaltyGoals: 1,
      freeKickGoalsAgainst: 0,
      penaltyGoalsAgainst: 0,
      // Nove funkcionalnosti
      ballRecoveries: 23,
      accuratePasses: 156,
      inaccuratePasses: 44,
      ballsLost: 32,
      foulsWon: 8,
      goalsConceded: 0
    },
    {
      id: '2',
      name: 'Ivan Horvat',
      number: '1',
      position: 'golman',
      matches: 18,
      minutes: 1620,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 89,
      penaltySaves: 3,
      freeKickSaves: 7,
      yellowCards: 1,
      redCards: 0,
      fouls: 2,
      freeKickGoals: 0,
      penaltyGoals: 0,
      freeKickGoalsAgainst: 5,
      penaltyGoalsAgainst: 2,
      // Nove funkcionalnosti
      ballRecoveries: 12,
      accuratePasses: 89,
      inaccuratePasses: 23,
      ballsLost: 15,
      foulsWon: 3,
      goalsConceded: 28
    }
  ];

  const seasons = ['2023-24', '2022-23', '2021-22'];
  const matches = [
    { id: 'all', name: 'Sve utakmice' },
    { id: '1', name: 'Dinamo vs Hajduk (3:2)' },
    { id: '2', name: 'Dinamo vs Rijeka (1:1)' },
    { id: '3', name: 'Dinamo vs Osijek (2:0)' }
  ];

  const calculateEfficiency = (stats: PlayerStats) => {
    if (stats.position === 'golman') {
      return stats.goalkeeperSaves > 0 ? ((stats.goalkeeperSaves / (stats.goalkeeperSaves + stats.freeKickGoalsAgainst + stats.penaltyGoalsAgainst)) * 100).toFixed(1) : '0.0';
    } else {
      return stats.shotsOnTarget > 0 ? ((stats.goals / stats.shotsOnTarget) * 100).toFixed(1) : '0.0';
    }
  };

  const exportStats = () => {
    // Simulacija exporta podataka
    alert('Statistika je izvezena u CSV formatu!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Statistika i analiza</h1>
            <p className="text-gray-600">Pregledajte detaljne statistike igrača i momčadi</p>
          </div>
          <button
            onClick={exportStats}
            className="btn-secondary flex items-center"
          >
            <Download className="h-4 w-4 mr-2" />
            Izvezi podatke
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sezona</label>
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="input-field"
            >
              {seasons.map(season => (
                <option key={season} value={season}>{season}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Utakmica</label>
            <select
              value={selectedMatch}
              onChange={(e) => setSelectedMatch(e.target.value)}
              className="input-field"
            >
              {matches.map(match => (
                <option key={match.id} value={match.id}>{match.name}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-end">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={comparisonMode}
                onChange={(e) => setComparisonMode(e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-2 text-sm text-gray-700">Usporedba igrača</span>
            </label>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={() => setComparisonMode(!comparisonMode)}
              className="btn-primary flex items-center"
            >
                              <BarChart3 className="h-4 w-4 mr-2" />
              {comparisonMode ? 'Zatvori usporedbu' : 'Usporedi igrače'}
            </button>
          </div>
        </div>
      </div>

      {/* Player Comparison */}
      {comparisonMode && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2 text-primary-600" />
            Usporedba igrača
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Igrač 1</label>
              <select
                value={selectedPlayer1}
                onChange={(e) => setSelectedPlayer1(e.target.value)}
                className="input-field"
              >
                <option value="">Odaberite igrača</option>
                {mockPlayerStats.map(player => (
                  <option key={player.id} value={player.id}>{player.name} ({player.number})</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Igrač 2</label>
              <select
                value={selectedPlayer2}
                onChange={(e) => setSelectedPlayer2(e.target.value)}
                className="input-field"
              >
                <option value="">Odaberite igrača</option>
                {mockPlayerStats.map(player => (
                  <option key={player.id} value={player.id}>{player.name} ({player.number})</option>
                ))}
              </select>
            </div>
          </div>

          {selectedPlayer1 && selectedPlayer2 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[selectedPlayer1, selectedPlayer2].map((playerId, index) => {
                const player = mockPlayerStats.find(p => p.id === playerId);
                if (!player) return null;
                
                return (
                  <div key={playerId} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{player.name} ({player.number})</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Utakmice:</span>
                        <span className="font-medium">{player.matches}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Minute:</span>
                        <span className="font-medium">{player.minutes}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Golovi:</span>
                        <span className="font-medium text-green-600">{player.goals}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Asistencije:</span>
                        <span className="font-medium text-blue-600">{player.assists}</span>
                      </div>
                      {player.position === 'golman' ? (
                        <>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Obrane:</span>
                            <span className="font-medium text-purple-600">{player.goalkeeperSaves}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Efikasnost:</span>
                            <span className="font-medium text-orange-600">{calculateEfficiency(player)}%</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Udarci prema golu:</span>
                            <span className="font-medium">{player.shotsOnTarget}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Efikasnost:</span>
                            <span className="font-medium text-orange-600">{calculateEfficiency(player)}%</span>
                          </div>
                        </>
                      )}
                      
                      {/* Nove funkcionalnosti */}
                      <div className="border-t pt-3 mt-3">
                        <div className="text-sm font-medium text-gray-700 mb-2">Posjed lopte</div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Oduzeta lopta:</span>
                            <span className="font-medium text-lime-600">{player.ballRecoveries}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Izgubljena lopta:</span>
                            <span className="font-medium text-red-600">{player.ballsLost}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="text-sm font-medium text-gray-700 mb-2">Dodavanja</div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Točna:</span>
                            <span className="font-medium text-emerald-600">{player.accuratePasses}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Netočna:</span>
                            <span className="font-medium text-amber-600">{player.inaccuratePasses}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Točnost:</span>
                            <span className="font-medium text-blue-600">
                              {player.accuratePasses + player.inaccuratePasses > 0 
                                ? Math.round((player.accuratePasses / (player.accuratePasses + player.inaccuratePasses)) * 100)
                                : 0}%
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border-t pt-3">
                        <div className="text-sm font-medium text-gray-700 mb-2">Disciplina</div>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-xs text-gray-600">Izboreni prekršaji:</span>
                            <span className="font-medium text-violet-600">{player.foulsWon}</span>
                          </div>
                          {player.goalsConceded > 0 && (
                            <div className="flex justify-between">
                              <span className="text-xs text-gray-600">Primljeni golovi:</span>
                              <span className="font-medium text-red-600">{player.goalsConceded}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Overall Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <BarChart3 className="h-5 w-5 mr-2 text-primary-600" />
          Ukupna statistika momčadi
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">18</div>
            <div className="text-sm text-blue-800">Utakmica</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">45</div>
            <div className="text-sm text-green-800">Postignutih golova</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">32</div>
            <div className="text-sm text-purple-800">Primljenih golova</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">12</div>
            <div className="text-sm text-yellow-800">Žutih kartona</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">2</div>
            <div className="text-sm text-red-800">Crvenih kartona</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">+13</div>
            <div className="text-sm text-orange-800">Gol razlika</div>
          </div>
          
          {/* Nove statistike */}
          <div className="text-center p-4 bg-lime-50 rounded-lg">
            <div className="text-2xl font-bold text-lime-600">156</div>
            <div className="text-sm text-lime-800">Oduzetih lopti</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">89</div>
            <div className="text-sm text-red-800">Izgubljenih lopti</div>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-lg">
            <div className="text-2xl font-bold text-amber-600">78%</div>
            <div className="text-sm text-amber-800">Točnost dodavanja</div>
          </div>
          <div className="text-center p-4 bg-violet-50 rounded-lg">
            <div className="text-2xl font-bold text-violet-600">45</div>
            <div className="text-sm text-violet-800">Izborenih prekršaja</div>
          </div>
          <div className="text-center p-4 bg-cyan-50 rounded-lg">
            <div className="text-2xl font-bold text-cyan-600">67</div>
            <div className="text-sm text-cyan-800">Učinjenih prekršaja</div>
          </div>
          <div className="text-center p-4 bg-teal-50 rounded-lg">
            <div className="text-2xl font-bold text-teal-600">245</div>
            <div className="text-sm text-teal-800">Točnih dodavanja</div>
          </div>
        </div>
      </div>

      {/* Individual Player Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Users className="h-5 w-5 mr-2 text-primary-600" />
          Statistika po igračima
        </h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Igrač
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utakmice
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Minute
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Golovi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Asistencije
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Udarci prema golu
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Obrane
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Efikasnost
                </th>
                {/* Nove kolone */}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Točnost dodavanja
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Oduzete lopte
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Izboreni prekršaji
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockPlayerStats.map((player) => (
                <tr key={player.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-600">{player.number}</span>
                        </div>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{player.name}</div>
                        <div className="text-sm text-gray-500">{player.position}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{player.matches}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{player.minutes}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">{player.goals}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{player.assists}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{player.shotsOnTarget}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {player.position === 'golman' ? player.goalkeeperSaves : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-orange-600">
                    {calculateEfficiency(player)}%
                  </td>
                  {/* Nove kolone */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {player.accuratePasses + player.inaccuratePasses > 0 
                      ? Math.round((player.accuratePasses / (player.accuratePasses + player.inaccuratePasses)) * 100)
                      : 0}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{player.ballRecoveries}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{player.foulsWon}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-primary-600" />
          Trendovi performansi
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-md font-medium text-gray-900 mb-3">Golovi po utakmici</h3>
            <div className="space-y-2">
              {[3, 2, 1, 2, 3, 1, 2, 3, 2, 1, 3, 2, 1, 2, 3, 2, 1, 2].map((goals, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 w-8">#{index + 1}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${(goals / 3) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-gray-700 w-6">{goals}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-md font-medium text-gray-900 mb-3">Primljeni golovi po utakmici</h3>
            <div className="space-y-2">
              {[1, 2, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1].map((goals, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 w-8">#{index + 1}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full" 
                      style={{ width: `${(goals / 2) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-gray-700 w-6">{goals}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;

