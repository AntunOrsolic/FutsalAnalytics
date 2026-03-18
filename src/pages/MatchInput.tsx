import React, { useState } from 'react';
import { 
  Save, 
  Plus, 
  X, 
  Clock, 
  Users, 
  Target, 
  Shield, 
  Award,
  AlertTriangle,
  UserCheck,
  UserX,
  Play,
  Pause,
  ArrowLeftRight
} from 'lucide-react';

interface PlayerMatchData {
  id: string;
  name: string;
  number: string;
  position: 'goalkeeper' | 'defender' | 'right_back' | 'left_back' | 'pivot';
  isStarting: boolean;
  isSubbedOut: boolean;
  isRedCarded: boolean;
  yellowCards: number;
  minutesPlayed: number;
  goals: number;
  assists: number;
  shotsOnTarget: number;
  blockedShots: number;
  corners: number;
  goalkeeperSaves: number;
  penaltySaves: number;
  freeKickSaves: number;
  fouls: number;
  freeKickGoals: number;
  penaltyGoals: number;
  tenMeterGoals: number;
  ownGoals: number;
  goalsConceded: number;
  substitutions: Array<{ timeIn: number; timeOut: number }>;
  // Nove funkcionalnosti
  ballRecoveries: number;        // Oduzeta lopta
  accuratePasses: number;        // Točna dodavanja
  inaccuratePasses: number;      // Netočna dodavanja
  ballsLost: number;             // Izgubljena lopta
  foulsWon: number;              // Izboreni prekršaji
}

interface GoalEvent {
  playerId: string;
  type: 'goal' | 'free_kick' | 'penalty' | 'ten_meter' | 'own_goal';
  minute: number;
}

interface FoulEvent {
  playerId: string;
  type: 'foul' | 'indirect' | 'yellow_card' | 'red_card';
  minute: number;
}

type EventType = 
  | 'goal' | 'assist' | 'shot_on_target' | 'corner'
  | 'save' | 'blocked_shot' | 'penalty_save' | 'ten_meter_save'
  | 'foul' | 'indirect' | 'yellow_card' | 'red_card'
  | 'substitution'
  // Nove funkcionalnosti
  | 'ball_recovery' | 'accurate_pass' | 'inaccurate_pass'
  | 'ball_lost' | 'foul_won';

const MatchInput: React.FC = () => {
  const [matchData, setMatchData] = useState({
    homeTeam: 'Dinamo Zagreb',
    awayTeam: 'Hajduk Split',
    date: '',
    venue: '',
    homeScore: 0,
    awayScore: 0,
    isLive: false
  });

  const [players, setPlayers] = useState<PlayerMatchData[]>([
    // Početna postava (1 golman + 4 igrača)
    {
      id: '1',
      name: 'Marko Kovač',
      number: '1',
      position: 'goalkeeper',
      isStarting: true,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    },
    {
      id: '2',
      name: 'Ivan Horvat',
      number: '4',
      position: 'defender',
      isStarting: true,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    },
    {
      id: '3',
      name: 'Petar Novak',
      number: '7',
      position: 'right_back',
      isStarting: true,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    },
    {
      id: '4',
      name: 'Ante Marić',
      number: '9',
      position: 'left_back',
      isStarting: true,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    },
    {
      id: '5',
      name: 'Luka Jurić',
      number: '11',
      position: 'pivot',
      isStarting: true,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    },
    // Zamjene
    {
      id: '6',
      name: 'Tomislav Barišić',
      number: '2',
      position: 'defender',
      isStarting: false,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    },
    {
      id: '7',
      name: 'Mario Kovačević',
      number: '3',
      position: 'pivot',
      isStarting: false,
      isSubbedOut: false,
      isRedCarded: false,
      yellowCards: 0,
      minutesPlayed: 0,
      goals: 0,
      assists: 0,
      shotsOnTarget: 0,
      blockedShots: 0,
      corners: 0,
      goalkeeperSaves: 0,
      penaltySaves: 0,
      freeKickSaves: 0,
      fouls: 0,
      freeKickGoals: 0,
      penaltyGoals: 0,
      tenMeterGoals: 0,
      ownGoals: 0,
      goalsConceded: 0,
      substitutions: [],
      // Nove funkcionalnosti
      ballRecoveries: 0,
      accuratePasses: 0,
      inaccuratePasses: 0,
      ballsLost: 0,
      foulsWon: 0
    }
  ]);

  const [currentMinute, setCurrentMinute] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showFoulModal, setShowFoulModal] = useState(false);
  const [showPlayerSelectModal, setShowPlayerSelectModal] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerMatchData | null>(null);
  const [pendingEvent, setPendingEvent] = useState<EventType | null>(null);
  const [goalType, setGoalType] = useState<'goal' | 'free_kick' | 'penalty' | 'ten_meter' | 'own_goal'>('goal');
  const [foulType, setFoulType] = useState<'foul' | 'indirect' | 'yellow_card' | 'red_card'>('foul');
  
  // Nova stanja za zamjene
  const [isSubstitutionMode, setIsSubstitutionMode] = useState(false);
  const [playerToSubOut, setPlayerToSubOut] = useState<PlayerMatchData | null>(null);

  // Timer logic
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setCurrentMinute(prev => {
          const newMinute = prev + 1;
          
          // Ažuriraj vrijeme provedeno na terenu za sve aktivne igrače
          setPlayers(prevPlayers => prevPlayers.map(player => {
            if (player.isStarting && !player.isSubbedOut && !player.isRedCarded) {
              return { ...player, minutesPlayed: player.minutesPlayed + 1 };
            }
            return player;
          }));
          
          return newMinute;
        });
      }, 60000); // 1 minuta
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const updatePlayerField = (playerId: string, field: keyof PlayerMatchData, value: any) => {
    setPlayers(prev => prev.map(player => 
      player.id === playerId 
        ? { ...player, [field]: value }
        : player
    ));
  };

  // Funkcija za pokretanje događaja - prvo odabir igrača
  const handleEvent = (eventType: EventType) => {
    setPendingEvent(eventType);
    setShowPlayerSelectModal(true);
  };

  // Funkcija za odabir igrača i pokretanje događaja
  const handlePlayerSelect = (player: PlayerMatchData) => {
    setSelectedPlayer(player);
    setShowPlayerSelectModal(false);

    // Pokreni odgovarajući modal ili direktno izvrši događaj
    switch (pendingEvent) {
      case 'goal':
        setShowGoalModal(true);
        break;
      case 'foul':
      case 'yellow_card':
      case 'red_card':
        setFoulType(pendingEvent === 'foul' ? 'foul' : pendingEvent === 'yellow_card' ? 'yellow_card' : 'red_card');
        setShowFoulModal(true);
        break;
      default:
        // Direktno izvrši jednostavne događaje
        executeEvent(pendingEvent!, player);
        break;
    }
  };

  // Izvršavanje jednostavnih događaja
  const executeEvent = (eventType: EventType, player: PlayerMatchData) => {
    switch (eventType) {
      case 'assist':
        updatePlayerField(player.id, 'assists', player.assists + 1);
        // Asistencija se automatski računa kao točno dodavanje
        updatePlayerField(player.id, 'accuratePasses', player.accuratePasses + 1);
        break;
      case 'shot_on_target':
        updatePlayerField(player.id, 'shotsOnTarget', player.shotsOnTarget + 1);
        break;
      case 'corner':
        updatePlayerField(player.id, 'corners', player.corners + 1);
        break;
      case 'save':
        updatePlayerField(player.id, 'goalkeeperSaves', player.goalkeeperSaves + 1);
        break;
      case 'blocked_shot':
        updatePlayerField(player.id, 'blockedShots', player.blockedShots + 1);
        break;
      case 'penalty_save':
        updatePlayerField(player.id, 'penaltySaves', player.penaltySaves + 1);
        break;
      case 'ten_meter_save':
        updatePlayerField(player.id, 'freeKickSaves', player.freeKickSaves + 1);
        break;
      case 'indirect':
        updatePlayerField(player.id, 'fouls', player.fouls + 1);
        break;
      // Nove funkcionalnosti
      case 'ball_recovery':
        updatePlayerField(player.id, 'ballRecoveries', player.ballRecoveries + 1);
        break;
      case 'accurate_pass':
        updatePlayerField(player.id, 'accuratePasses', player.accuratePasses + 1);
        break;
      case 'inaccurate_pass':
        updatePlayerField(player.id, 'inaccuratePasses', player.inaccuratePasses + 1);
        break;
      case 'ball_lost':
        updatePlayerField(player.id, 'ballsLost', player.ballsLost + 1);
        break;
      case 'foul_won':
        updatePlayerField(player.id, 'foulsWon', player.foulsWon + 1);
        break;
    }
    
    setSelectedPlayer(null);
    setPendingEvent(null);
  };

  const handleGoal = (player: PlayerMatchData) => {
    setSelectedPlayer(player);
    setShowGoalModal(true);
  };

  const confirmGoal = () => {
    if (!selectedPlayer) return;

    const newMinute = currentMinute;
    
    // Ažuriraj statistiku igrača
    updatePlayerField(selectedPlayer.id, 'goals', selectedPlayer.goals + 1);
    
    // Dodaj specifičan tip gola
    switch (goalType) {
      case 'free_kick':
        updatePlayerField(selectedPlayer.id, 'freeKickGoals', selectedPlayer.freeKickGoals + 1);
        break;
      case 'penalty':
        updatePlayerField(selectedPlayer.id, 'penaltyGoals', selectedPlayer.penaltyGoals + 1);
        break;
      case 'ten_meter':
        updatePlayerField(selectedPlayer.id, 'tenMeterGoals', selectedPlayer.tenMeterGoals + 1);
        break;
      case 'own_goal':
        updatePlayerField(selectedPlayer.id, 'ownGoals', selectedPlayer.ownGoals + 1);
        // Own goal se ne računa kao gol za igrača
        updatePlayerField(selectedPlayer.id, 'goals', selectedPlayer.goals);
        break;
    }

    // Ažuriraj rezultat
    if (goalType === 'own_goal') {
      setMatchData(prev => ({ ...prev, awayScore: prev.awayScore + 1 }));
    } else {
      setMatchData(prev => ({ ...prev, homeScore: prev.homeScore + 1 }));
    }

    setShowGoalModal(false);
    setSelectedPlayer(null);
  };

  const handleFoul = (player: PlayerMatchData) => {
    setSelectedPlayer(player);
    setShowFoulModal(true);
  };

  const confirmFoul = () => {
    if (!selectedPlayer) return;

    const newMinute = currentMinute;
    
    // Ažuriraj statistiku igrača
    updatePlayerField(selectedPlayer.id, 'fouls', selectedPlayer.fouls + 1);
    
    // Dodaj specifičan tip prekršaja
    switch (foulType) {
      case 'yellow_card':
        const newYellowCards = selectedPlayer.yellowCards + 1;
        updatePlayerField(selectedPlayer.id, 'yellowCards', newYellowCards);
        
        // Ako je drugi žuti karton, automatski crveni
        if (newYellowCards >= 2) {
          updatePlayerField(selectedPlayer.id, 'isRedCarded', true);
        }
        break;
      case 'red_card':
        updatePlayerField(selectedPlayer.id, 'isRedCarded', true);
        break;
    }

    setShowFoulModal(false);
    setSelectedPlayer(null);
  };

  // Nova logika za zamjene
  const handleSubstitutionStart = (player: PlayerMatchData) => {
    if (player.isRedCarded || !player.isStarting || player.isSubbedOut) return;
    
    setIsSubstitutionMode(true);
    setPlayerToSubOut(player);
  };

  const handleSubstitutionComplete = (playerIn: PlayerMatchData) => {
    if (!playerToSubOut || playerIn.isRedCarded) return;
    
    // Označi igrača koji izlazi
    updatePlayerField(playerToSubOut.id, 'isSubbedOut', true);
    
    // Dodaj zamjenu u statistiku (vrijeme izlaska)
    updatePlayerField(playerToSubOut.id, 'substitutions', [
      ...playerToSubOut.substitutions,
      { timeIn: 0, timeOut: currentMinute }
    ]);
    
    // Označi igrača koji ulazi kao početnu postavu
    updatePlayerField(playerIn.id, 'isStarting', true);
    updatePlayerField(playerIn.id, 'isSubbedOut', false);
    
    // Dodaj zamjenu u statistiku (vrijeme ulaska)
    updatePlayerField(playerIn.id, 'substitutions', [
      ...playerIn.substitutions,
      { timeIn: currentMinute, timeOut: 0 }
    ]);
    
    // Resetiraj stanje zamjene
    setIsSubstitutionMode(false);
    setPlayerToSubOut(null);
  };

  const cancelSubstitution = () => {
    setIsSubstitutionMode(false);
    setPlayerToSubOut(null);
  };

  const handleSave = () => {
    // Prikaži detaljni izvještaj s vremenom provedenim na terenu
    const matchReport = generateMatchReport();
    console.log('Match data:', { matchData, players });
    console.log('Match report:', matchReport);
    
    // Prikaži alert s osnovnim informacijama
    const totalMinutes = currentMinute;
    const totalGoals = matchData.homeScore + matchData.awayScore;
    alert(`Podaci o utakmici su spremljeni!\n\nVrijeme utakmice: ${totalMinutes} minuta\nUkupno golova: ${totalGoals}\n\nDetaljni izvještaj je dostupan u konzoli.`);
  };

  // Funkcija za protivničke golove - ažurira samo igrače na terenu
  const handleOpponentGoal = () => {
    // Dodaj gol protivniku
    setMatchData(prev => ({ ...prev, awayScore: prev.awayScore + 1 }));
    
    // Dodaj "primljeni gol" SAMO igračima koji su trenutno na terenu
    setPlayers(prev => prev.map(player => {
      if (player.isStarting && !player.isSubbedOut && !player.isRedCarded) {
        return { ...player, goalsConceded: player.goalsConceded + 1 };
      }
      return player;
    }));
  };

  // Funkcija za generiranje izvještaja utakmice
  const generateMatchReport = () => {
    const report = {
      matchInfo: {
        homeTeam: matchData.homeTeam,
        awayTeam: matchData.awayTeam,
        finalScore: `${matchData.homeScore} - ${matchData.awayScore}`,
        totalMinutes: currentMinute,
        isLive: matchData.isLive
      },
      playerStats: players.map(player => {
        const substitutions = player.substitutions;
        const timesSubbedIn = substitutions.filter(sub => sub.timeIn > 0).length;
        const timesSubbedOut = substitutions.filter(sub => sub.timeOut > 0).length;
        
        return {
          id: player.id,
          name: player.name,
          number: player.number,
          position: getPositionLabel(player.position),
          minutesPlayed: player.minutesPlayed,
          timesSubbedIn,
          timesSubbedOut,
          totalSubstitutions: substitutions.length,
          goals: player.goals,
          assists: player.assists,
          shotsOnTarget: player.shotsOnTarget,
          blockedShots: player.blockedShots,
          corners: player.corners,
          goalkeeperSaves: player.goalkeeperSaves,
          penaltySaves: player.penaltySaves,
          freeKickSaves: player.freeKickSaves,
          fouls: player.fouls,
          yellowCards: player.yellowCards,
          isRedCarded: player.isRedCarded,
          freeKickGoals: player.freeKickGoals,
          penaltyGoals: player.penaltyGoals,
          tenMeterGoals: player.tenMeterGoals,
          ownGoals: player.ownGoals,
          goalsConceded: player.goalsConceded,
          // Nove funkcionalnosti
          ballRecoveries: player.ballRecoveries,
          accuratePasses: player.accuratePasses,
          inaccuratePasses: player.inaccuratePasses,
          ballsLost: player.ballsLost,
          foulsWon: player.foulsWon,
          substitutions: substitutions.map(sub => ({
            timeIn: sub.timeIn > 0 ? `${sub.timeIn}'` : '-',
            timeOut: sub.timeOut > 0 ? `${sub.timeOut}'` : '-'
          }))
        };
      }),
      summary: {
        totalGoals: matchData.homeScore + matchData.awayScore,
        totalAssists: players.reduce((sum, p) => sum + p.assists, 0),
        totalShotsOnTarget: players.reduce((sum, p) => sum + p.shotsOnTarget, 0),
        totalFouls: players.reduce((sum, p) => sum + p.fouls, 0),
        totalYellowCards: players.reduce((sum, p) => sum + p.yellowCards, 0),
        totalRedCards: players.filter(p => p.isRedCarded).length,
        totalSubstitutions: players.reduce((sum, p) => sum + p.substitutions.length, 0),
        // Nove funkcionalnosti
        totalBallRecoveries: players.reduce((sum, p) => sum + p.ballRecoveries, 0),
        totalAccuratePasses: players.reduce((sum, p) => sum + p.accuratePasses, 0),
        totalInaccuratePasses: players.reduce((sum, p) => sum + p.inaccuratePasses, 0),
        totalBallsLost: players.reduce((sum, p) => sum + p.ballsLost, 0),
        totalFoulsWon: players.reduce((sum, p) => sum + p.foulsWon, 0)
      }
    };
    
    return report;
  };

  const startingPlayers = players.filter(p => p.isStarting && !p.isSubbedOut);
  const benchPlayers = players.filter(p => !p.isStarting && !p.isSubbedOut && !p.isRedCarded);
  const redCardedPlayers = players.filter(p => p.isRedCarded);

  // Dohvati dostupne igrače za događaje (samo aktivni igrači)
  const availablePlayers = players.filter(p => !p.isRedCarded && p.isStarting && !p.isSubbedOut);

  // Funkcija za prikaz pozicije na hrvatskom
  const getPositionLabel = (position: PlayerMatchData['position']) => {
    switch (position) {
      case 'goalkeeper': return 'Golman';
      case 'defender': return 'Zadnji';
      case 'right_back': return 'Desni bek';
      case 'left_back': return 'Lijevi bek';
      case 'pivot': return 'Pivot';
      default: return position;
    }
  };

  // Funkcija za formatiranje vremena
  const formatMinutes = (minutes: number) => {
    return `${minutes}'`;
  };



  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Praćenje utakmice</h1>
            <p className="text-gray-600">{matchData.homeTeam} vs {matchData.awayTeam}</p>
          </div>
          
          {/* Timer */}
          <div className="flex items-center space-x-4">
            <div className="text-4xl font-bold text-primary-600">{currentMinute}'</div>
            <div className="space-x-2">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`px-4 py-2 rounded-lg font-medium ${
                  isTimerRunning 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isTimerRunning ? ' Pauza' : ' Start'}
              </button>
              <button
                onClick={() => setCurrentMinute(prev => prev + 1)}
                className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                +1'
              </button>
            </div>
          </div>

          {/* Score */}
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">
              {matchData.homeScore} - {matchData.awayScore}
            </div>
            <div className="text-sm text-gray-600">Rezultat</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Players List */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          {/* Početna postava */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <UserCheck className="h-5 w-5 mr-2 text-green-600" />
              Početna postava
            </h2>
            <div className="space-y-2">
              {startingPlayers.map((player) => (
                <div
                  key={player.id}
                  className={`p-2 rounded-lg border-2 transition-all ${
                    player.isRedCarded 
                      ? 'border-red-500 bg-red-50 opacity-50' 
                      : isSubstitutionMode && playerToSubOut?.id === player.id
                      ? 'border-blue-500 bg-blue-100'
                      : isSubstitutionMode
                      ? 'border-gray-300 bg-gray-100 opacity-50'
                      : 'border-green-200 bg-green-50 hover:border-green-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{player.number}. {player.name}</div>
                      <div className="text-sm text-gray-600">{getPositionLabel(player.position)}</div>
                      <div className="text-xs text-blue-600 mt-1">
                        Vrijeme na terenu: {formatMinutes(player.minutesPlayed)}
                        {player.substitutions.length > 0 && (
                          <span className="ml-2 text-gray-500">
                            ({player.substitutions.length} zamjena)
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {!player.isRedCarded && !isSubstitutionMode && (
                        <button
                          onClick={() => handleSubstitutionStart(player)}
                          className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded"
                          title="Zamijeni igrača"
                        >
                          <ArrowLeftRight className="h-4 w-4" />
                        </button>
                      )}
                      {player.isRedCarded && (
                        <div className="text-red-600">
                          <AlertTriangle className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Zamjene */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <Users className="h-5 w-5 mr-2 text-blue-600" />
              Zamjene
            </h2>
            <div className="space-y-2">
              {benchPlayers.map((player) => (
                <div
                  key={player.id}
                  className={`p-2 rounded-lg border-2 transition-all ${
                    isSubstitutionMode && playerToSubOut
                      ? 'border-blue-500 bg-blue-100 hover:border-blue-600 cursor-pointer'
                      : 'border-blue-200 bg-blue-50'
                  }`}
                  onClick={isSubstitutionMode && playerToSubOut ? () => handleSubstitutionComplete(player) : undefined}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{player.number}. {player.name}</div>
                      <div className="text-sm text-gray-600">{getPositionLabel(player.position)}</div>
                      <div className="text-xs text-blue-600 mt-1">
                        Vrijeme na terenu: {formatMinutes(player.minutesPlayed)}
                        {player.substitutions.length > 0 && (
                          <span className="ml-2 text-gray-500">
                            ({player.substitutions.length} zamjena)
                          </span>
                        )}
                      </div>
                    </div>
                    {isSubstitutionMode && playerToSubOut && (
                      <div className="text-blue-600">
                        <ArrowLeftRight className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Cancel substitution button */}
            {isSubstitutionMode && (
              <div className="mt-3">
                <button
                  onClick={cancelSubstitution}
                  className="w-full px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg border border-gray-300"
                >
                  Odustani od zamjene
                </button>
              </div>
            )}
          </div>

          {/* Isključeni igrači */}
          {redCardedPlayers.length > 0 && (
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <UserX className="h-5 w-5 mr-2 text-red-600" />
                Isključeni igrači
              </h2>
              <div className="space-y-2">
                {redCardedPlayers.map((player) => (
                  <div
                    key={player.id}
                    className="p-2 rounded-lg border-2 border-red-500 bg-red-50 opacity-50"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">{player.number}. {player.name}</div>
                        <div className="text-sm text-gray-600">{getPositionLabel(player.position)}</div>
                        <div className="text-xs text-blue-600 mt-1">
                          Vrijeme na terenu: {formatMinutes(player.minutesPlayed)}
                          {player.substitutions.length > 0 && (
                            <span className="ml-2 text-gray-500">
                              ({player.substitutions.length} zamjena)
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-red-600">
                        <AlertTriangle className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side - Event Options */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Offensive Events */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Target className="h-5 w-5 mr-2 text-green-600" />
                Napad
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleEvent('goal')}
                  className="p-4 bg-green-100 border-2 border-green-200 rounded-lg hover:border-green-400 transition-all text-center"
                >
                  <Target className="h-6 w-6 mx-auto mb-2 text-green-600" />
                  <div className="font-medium text-green-800">Gol</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('assist')}
                  className="p-4 bg-blue-100 border-2 border-blue-200 rounded-lg hover:border-blue-400 transition-all text-center"
                >
                  <Target className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                  <div className="font-medium text-blue-800">Asistencija</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('shot_on_target')}
                  className="p-4 bg-purple-100 border-2 border-purple-200 rounded-lg hover:border-purple-400 transition-all text-center"
                >
                  <Target className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                  <div className="font-medium text-purple-800">Udarac prema golu</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('corner')}
                  className="p-4 bg-orange-100 border-2 border-orange-200 rounded-lg hover:border-orange-400 transition-all text-center"
                >
                  <Target className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                  <div className="font-medium text-orange-800">Korner</div>
                </button>
                
                {/* Nove funkcionalnosti za dodavanja */}
                <button 
                  onClick={() => handleEvent('accurate_pass')}
                  className="p-4 bg-emerald-100 border-2 border-emerald-200 rounded-lg hover:border-emerald-400 transition-all text-center"
                >
                  <Target className="h-6 w-6 mx-auto mb-2 text-emerald-600" />
                  <div className="font-medium text-emerald-800">Točno dodavanje</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('inaccurate_pass')}
                  className="p-4 bg-amber-100 border-2 border-amber-200 rounded-lg hover:border-amber-400 transition-all text-center"
                >
                  <Target className="h-6 w-6 mx-auto mb-2 text-amber-600" />
                  <div className="font-medium text-amber-800">Netočno dodavanje</div>
                </button>
              </div>
            </div>

            {/* Defensive Events */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Shield className="h-5 w-5 mr-2 text-blue-600" />
                Obrana
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => handleEvent('save')}
                  className="p-4 bg-blue-100 border-2 border-blue-200 rounded-lg hover:border-blue-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                  <div className="font-medium text-blue-800">Obrana</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('blocked_shot')}
                  className="p-4 bg-indigo-100 border-2 border-indigo-200 rounded-lg hover:border-indigo-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-indigo-600" />
                  <div className="font-medium text-indigo-800">Blokiran udarac</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('penalty_save')}
                  className="p-4 bg-cyan-100 border-2 border-cyan-200 rounded-lg hover:border-cyan-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-cyan-600" />
                  <div className="font-medium text-cyan-800">Obranjen penal</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('ten_meter_save')}
                  className="p-4 bg-teal-100 border-2 border-teal-200 rounded-lg hover:border-teal-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-teal-600" />
                  <div className="font-medium text-teal-800">Obranjen 10m</div>
                </button>
                
                {/* Nove funkcionalnosti za posjed lopte */}
                <button 
                  onClick={() => handleEvent('ball_recovery')}
                  className="p-4 bg-lime-100 border-2 border-lime-200 rounded-lg hover:border-lime-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-lime-600" />
                  <div className="font-medium text-lime-800">Oduzeta lopta</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('ball_lost')}
                  className="p-4 bg-red-100 border-2 border-red-200 rounded-lg hover:border-red-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-red-600" />
                  <div className="font-medium text-red-800">Izgubljena lopta</div>
                </button>
              </div>
              
              {/* Protivnički gol - poseban gumb */}
              <div className="mt-4">
                <button 
                  onClick={handleOpponentGoal}
                  className="w-full p-4 bg-red-100 border-2 border-red-200 rounded-lg hover:border-red-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-red-600" />
                  <div className="font-medium text-red-800">Protivnički gol</div>
                  <div className="text-xs text-red-600 mt-1">Dodaj gol protivniku i ažuriraj obrambenu statistiku</div>
                </button>
              </div>
            </div>

            {/* Disciplinary Events */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-yellow-600" />
                Disciplina
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleEvent('foul')}
                  className="p-4 bg-yellow-100 border-2 border-yellow-200 rounded-lg hover:border-yellow-400 transition-all text-center"
                >
                  <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-yellow-600" />
                  <div className="font-medium text-yellow-800">Prekršaj</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('indirect')}
                  className="p-4 bg-orange-100 border-2 border-orange-200 rounded-lg hover:border-orange-400 transition-all text-center"
                >
                  <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                  <div className="font-medium text-orange-800">Indirekt</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('yellow_card')}
                  className="p-4 bg-yellow-100 border-2 border-yellow-200 rounded-lg hover:border-yellow-400 transition-all text-center"
                >
                  <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-yellow-600" />
                  <div className="font-medium text-yellow-800">Žuti karton</div>
                </button>
                
                <button 
                  onClick={() => handleEvent('red_card')}
                  className="p-4 bg-red-100 border-2 border-red-200 rounded-lg hover:border-red-400 transition-all text-center"
                >
                  <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-red-600" />
                  <div className="font-medium text-red-800">Crveni karton</div>
                </button>
                
                {/* Izboreni prekršaj */}
                <button 
                  onClick={() => handleEvent('foul_won')}
                  className="p-4 bg-violet-100 border-2 border-violet-200 rounded-lg hover:border-violet-400 transition-all text-center"
                >
                  <Shield className="h-6 w-6 mx-auto mb-2 text-violet-600" />
                  <div className="font-medium text-violet-800">Izboren prekršaj</div>
                </button>
              </div>
            </div>

            {/* Substitutions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Users className="h-5 w-5 mr-2 text-purple-600" />
                Zamjene
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 bg-purple-100 border-2 border-purple-200 rounded-lg text-center">
                  <Users className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                  <div className="font-medium text-purple-800">Zamjena</div>
                  <div className="text-xs text-purple-600 mt-1">Kliknite na swap ikonu pored igrača</div>
                </div>
                
                <button className="p-4 bg-gray-100 border-2 border-gray-200 rounded-lg hover:border-gray-400 transition-all text-center">
                  <Clock className="h-6 w-6 mx-auto mb-2 text-gray-600" />
                  <div className="font-medium text-gray-800">Vrijeme</div>
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <button onClick={handleSave} className="btn-primary flex items-center">
              <Save className="h-4 w-4 mr-2" />
              Spremi podatke o utakmici
            </button>
          </div>
        </div>
      </div>

      {/* Player Selection Modal */}
      {showPlayerSelectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-h-96 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Odaberite igrača za {pendingEvent === 'goal' ? 'gol' : 
                                   pendingEvent === 'assist' ? 'asistenciju' :
                                   pendingEvent === 'shot_on_target' ? 'udarac prema golu' :
                                   pendingEvent === 'corner' ? 'korner' :
                                   pendingEvent === 'save' ? 'obranu' :
                                   pendingEvent === 'blocked_shot' ? 'blokiran udarac' :
                                   pendingEvent === 'penalty_save' ? 'obranjen penal' :
                                   pendingEvent === 'ten_meter_save' ? 'obranjen 10m' :
                                   pendingEvent === 'foul' ? 'prekršaj' :
                                   pendingEvent === 'indirect' ? 'indirekt' :
                                   pendingEvent === 'yellow_card' ? 'žuti karton' :
                                   pendingEvent === 'red_card' ? 'crveni karton' :
                                   pendingEvent === 'substitution' ? 'zamjenu' : 'događaj'}
            </h3>
            
            <div className="space-y-2">
              {availablePlayers.map((player) => (
                <button
                  key={player.id}
                  onClick={() => handlePlayerSelect(player)}
                  className="w-full p-3 text-left rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all"
                >
                  <div className="font-medium text-gray-900">{player.number}. {player.name}</div>
                  <div className="text-sm text-gray-600">{getPositionLabel(player.position)}</div>
                  <div className="text-xs text-blue-600 mt-1">
                    Vrijeme na terenu: {formatMinutes(player.minutesPlayed)}
                  </div>
                  {/* Nove statistike */}
                  <div className="text-xs text-gray-500 mt-1 grid grid-cols-2 gap-2">
                    <span>Točna: {player.accuratePasses}</span>
                    <span>Oduzeta: {player.ballRecoveries}</span>
                    <span>Izboreni: {player.foulsWon}</span>
                  </div>
                </button>
              ))}
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowPlayerSelectModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Odustani
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Goal Modal */}
      {showGoalModal && selectedPlayer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Gol za {selectedPlayer.name}
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={() => setGoalType('goal')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  goalType === 'goal' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Gol iz igre</div>
                <div className="text-sm text-gray-600">Običan gol</div>
              </button>
              
              <button
                onClick={() => setGoalType('free_kick')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  goalType === 'free_kick' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Slobodnjak</div>
                <div className="text-sm text-gray-600">Gol iz slobodnog udarca</div>
              </button>
              
              <button
                onClick={() => setGoalType('penalty')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  goalType === 'penalty' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Penal</div>
                <div className="text-sm text-gray-600">Gol iz penala</div>
              </button>
              
              <button
                onClick={() => setGoalType('ten_meter')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  goalType === 'ten_meter' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">10 metara</div>
                <div className="text-sm text-gray-600">Gol iz 10 metara</div>
              </button>
              
              <button
                onClick={() => setGoalType('own_goal')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  goalType === 'own_goal' 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Autogol</div>
                <div className="text-sm text-gray-600">Gol u vlastitu mrežu</div>
                </button>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowGoalModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Odustani
              </button>
              <button
                onClick={confirmGoal}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Potvrdi gol
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Foul Modal */}
      {showFoulModal && selectedPlayer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Prekršaj za {selectedPlayer.name}
            </h3>
            
            <div className="space-y-3">
              <button
                onClick={() => setFoulType('foul')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  foulType === 'foul' 
                    ? 'border-yellow-500 bg-yellow-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Prekršaj</div>
                <div className="text-sm text-gray-600">Običan prekršaj</div>
              </button>
              
              <button
                onClick={() => setFoulType('indirect')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  foulType === 'indirect' 
                    ? 'border-yellow-500 bg-yellow-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Indirekt</div>
                <div className="text-sm text-gray-600">Indirektan slobodni udarac</div>
              </button>
              
              <button
                onClick={() => setFoulType('yellow_card')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  foulType === 'yellow_card' 
                    ? 'border-yellow-500 bg-yellow-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Žuti karton</div>
                <div className="text-sm text-gray-600">
                  {selectedPlayer.yellowCards === 0 ? 'Prvi žuti karton' : 'Drugi žuti karton (automatski crveni)'}
                </div>
              </button>
              
              <button
                onClick={() => setFoulType('red_card')}
                className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                  foulType === 'red_card' 
                    ? 'border-red-500 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">Crveni karton</div>
                <div className="text-sm text-gray-600">Direktno isključenje</div>
              </button>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowFoulModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Odustani
              </button>
              <button
                onClick={confirmFoul}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
              >
                Potvrdi prekršaj
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchInput;

