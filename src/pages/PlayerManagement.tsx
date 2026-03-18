import React, { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Upload,
  User,
  Calendar,
  Ruler,
  Scale,
  Footprints
} from 'lucide-react';

interface Player {
  id: string;
  name: string;
  number: string;
  position: 'goalkeeper' | 'defender' | 'right_back' | 'left_back' | 'pivot';
  birthDate: string;
  height: number;
  weight: number;
  preferredFoot: 'left' | 'right' | 'both';
  profileImage?: string;
  email?: string;
  phone?: string;
  notes?: string;
}

const PlayerManagement: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([
    {
      id: '1',
      name: 'Marko Kovač',
      number: '1',
      position: 'goalkeeper',
      birthDate: '1995-03-15',
      height: 185,
      weight: 78,
      preferredFoot: 'right',
      email: 'marko.kovac@email.com',
      phone: '+385 91 123 4567',
      notes: 'Kapetan momčadi, odličan refleks'
    },
    {
      id: '2',
      name: 'Ivan Horvat',
      number: '4',
      position: 'defender',
      birthDate: '1993-07-22',
      height: 182,
      weight: 75,
      preferredFoot: 'left',
      email: 'ivan.horvat@email.com',
      phone: '+385 92 234 5678',
      notes: 'Snažan u duelu, dobar u zraku'
    },
    {
      id: '3',
      name: 'Petar Novak',
      number: '7',
      position: 'right_back',
      birthDate: '1997-11-08',
      height: 178,
      weight: 72,
      preferredFoot: 'right',
      email: 'petar.novak@email.com',
      phone: '+385 93 345 6789',
      notes: 'Brzi bek, dobar u napadu'
    }
  ]);

  const [isAddingPlayer, setIsAddingPlayer] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [newPlayer, setNewPlayer] = useState<Partial<Player>>({
    name: '',
    number: '',
    position: 'defender',
    birthDate: '',
    height: 0,
    weight: 0,
    preferredFoot: 'right',
    email: '',
    phone: '',
    notes: ''
  });

  // Funkcija za izračun godina
  const calculateAge = (birthDate: string): number => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  // Funkcija za formatiranje datuma
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('hr-HR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Funkcija za upload slike
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, playerId?: string) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        
        if (playerId) {
          // Ažuriraj postojećeg igrača
          setPlayers(prev => prev.map(player => 
            player.id === playerId 
              ? { ...player, profileImage: imageData }
              : player
          ));
        } else {
          // Dodaj novom igraču
          setNewPlayer(prev => ({ ...prev, profileImage: imageData }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Funkcija za uklanjanje slike
  const removeProfileImage = (playerId?: string) => {
    if (playerId) {
      setPlayers(prev => prev.map(player => 
        player.id === playerId 
          ? { ...player, profileImage: undefined }
          : player
      ));
    } else {
      setNewPlayer(prev => ({ ...prev, profileImage: undefined }));
    }
  };

  const handleAddPlayer = () => {
    if (newPlayer.name && newPlayer.number && newPlayer.birthDate) {
      const player: Player = {
        id: Date.now().toString(),
        name: newPlayer.name,
        number: newPlayer.number,
        position: newPlayer.position || 'defender',
        birthDate: newPlayer.birthDate,
        height: newPlayer.height || 0,
        weight: newPlayer.weight || 0,
        preferredFoot: newPlayer.preferredFoot || 'right',
        profileImage: newPlayer.profileImage,
        email: newPlayer.email,
        phone: newPlayer.phone,
        notes: newPlayer.notes
      };
      
      setPlayers(prev => [...prev, player]);
      setNewPlayer({
        name: '',
        number: '',
        position: 'defender',
        birthDate: '',
        height: 0,
        weight: 0,
        preferredFoot: 'right',
        email: '',
        phone: '',
        notes: ''
      });
      setIsAddingPlayer(false);
    }
  };

  const handleEditPlayer = (player: Player) => {
    setEditingPlayer(player);
    setNewPlayer(player);
  };

  const handleSaveEdit = () => {
    if (editingPlayer && newPlayer.name && newPlayer.number && newPlayer.birthDate) {
      const updatedPlayer: Player = {
        ...editingPlayer,
        name: newPlayer.name,
        number: newPlayer.number,
        position: newPlayer.position || 'defender',
        birthDate: newPlayer.birthDate,
        height: newPlayer.height || 0,
        weight: newPlayer.weight || 0,
        preferredFoot: newPlayer.preferredFoot || 'right',
        profileImage: newPlayer.profileImage,
        email: newPlayer.email,
        phone: newPlayer.phone,
        notes: newPlayer.notes
      };
      
      setPlayers(prev => prev.map(player => 
        player.id === editingPlayer.id ? updatedPlayer : player
      ));
      
      setEditingPlayer(null);
      setNewPlayer({
        name: '',
        number: '',
        position: 'defender',
        birthDate: '',
        height: 0,
        weight: 0,
        preferredFoot: 'right',
        email: '',
        phone: '',
        notes: ''
      });
    }
  };

  const handleDeletePlayer = (id: string) => {
    if (window.confirm('Jeste li sigurni da želite obrisati ovog igrača?')) {
      setPlayers(prev => prev.filter(player => player.id !== id));
    }
  };

  const getPositionLabel = (position: Player['position']) => {
    switch (position) {
      case 'goalkeeper': return 'Golman';
      case 'defender': return 'Zadnji';
      case 'right_back': return 'Desni bek';
      case 'left_back': return 'Lijevi bek';
      case 'pivot': return 'Pivot';
      default: return position;
    }
  };

  const getPreferredFootLabel = (foot: Player['preferredFoot']) => {
    switch (foot) {
      case 'left': return 'Lijeva';
      case 'right': return 'Desna';
      case 'both': return 'Obje';
      default: return foot;
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Upravljanje igračima</h1>
            <p className="text-gray-600">Dodajte, uredite i upravljajte igračima momčadi</p>
          </div>
          <button
            onClick={() => setIsAddingPlayer(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Dodaj igrača
          </button>
        </div>

        {/* Player Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <div key={player.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Profile Image Section */}
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative">
                {player.profileImage ? (
                  <div className="relative h-full">
                    <img
                      src={player.profileImage}
                      alt={player.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeProfileImage(player.id)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                      title="Ukloni sliku"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <User className="h-16 w-16 text-white opacity-50" />
                  </div>
                )}
                
                {/* Player Number Badge */}
                <div className="absolute bottom-2 left-2 bg-white text-gray-900 px-3 py-1 rounded-full font-bold text-lg shadow-md">
                  {player.number}
                </div>
              </div>

              {/* Player Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{player.name}</h3>
                    <p className="text-gray-600">{getPositionLabel(player.position)}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditPlayer(player)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Uredi igrača"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePlayer(player.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Obriši igrača"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Player Details */}
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Rođen: {formatDate(player.birthDate)}</span>
                    <span className="ml-2 font-medium text-gray-900">
                      ({calculateAge(player.birthDate)} god.)
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Ruler className="h-4 w-4 mr-2" />
                    <span>Visina: {player.height} cm</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Scale className="h-4 w-4 mr-2" />
                    <span>Težina: {player.weight} kg</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <Footprints className="h-4 w-4 mr-2" />
                    <span>Jača noga: {getPreferredFootLabel(player.preferredFoot)}</span>
                  </div>
                  
                  {player.email && (
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Email:</span> {player.email}
                    </div>
                  )}
                  
                  {player.phone && (
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Telefon:</span> {player.phone}
                    </div>
                  )}
                  
                  {player.notes && (
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">Napomene:</span> {player.notes}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Player Modal */}
        {(isAddingPlayer || editingPlayer) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {editingPlayer ? 'Uredi igrača' : 'Dodaj novog igrača'}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Ime i prezime *
                      </label>
                      <input
                        type="text"
                        value={newPlayer.name}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, name: e.target.value }))}
                        className="input-field"
                        placeholder="Unesite ime i prezime"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Broj dresa *
                      </label>
                      <input
                        type="text"
                        value={newPlayer.number}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, number: e.target.value }))}
                        className="input-field"
                        placeholder="Unesite broj dresa"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Pozicija *
                      </label>
                      <select
                        value={newPlayer.position}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, position: e.target.value as Player['position'] }))}
                        className="input-field"
                      >
                        <option value="goalkeeper">Golman</option>
                        <option value="defender">Zadnji</option>
                        <option value="right_back">Desni bek</option>
                        <option value="left_back">Lijevi bek</option>
                        <option value="pivot">Pivot</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Datum rođenja *
                      </label>
                      <input
                        type="date"
                        value={newPlayer.birthDate}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, birthDate: e.target.value }))}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Jača noga
                      </label>
                      <select
                        value={newPlayer.preferredFoot}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, preferredFoot: e.target.value as Player['preferredFoot'] }))}
                        className="input-field"
                      >
                        <option value="left">Lijeva</option>
                        <option value="right">Desna</option>
                        <option value="both">Obje</option>
                      </select>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Visina (cm)
                      </label>
                      <input
                        type="number"
                        value={newPlayer.height || ''}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, height: parseInt(e.target.value) || 0 }))}
                        className="input-field"
                        placeholder="Unesite visinu u cm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Težina (kg)
                      </label>
                      <input
                        type="number"
                        value={newPlayer.weight || ''}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, weight: parseInt(e.target.value) || 0 }))}
                        className="input-field"
                        placeholder="Unesite težinu u kg"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={newPlayer.email || ''}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, email: e.target.value }))}
                        className="input-field"
                        placeholder="Unesite email adresu"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Telefon
                      </label>
                      <input
                        type="tel"
                        value={newPlayer.phone || ''}
                        onChange={(e) => setNewPlayer(prev => ({ ...prev, phone: e.target.value }))}
                        className="input-field"
                        placeholder="Unesite broj telefona"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Profilna slika
                      </label>
                      <div className="flex items-center space-x-3">
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e)}
                            className="hidden"
                          />
                          <div className="btn-secondary flex items-center">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload slike
                          </div>
                        </label>
                        {newPlayer.profileImage && (
                          <button
                            onClick={() => removeProfileImage()}
                            className="btn-secondary text-red-600 hover:bg-red-50"
                          >
                            Ukloni
                          </button>
                        )}
                      </div>
                      {newPlayer.profileImage && (
                        <div className="mt-2">
                          <img
                            src={newPlayer.profileImage}
                            alt="Preview"
                            className="w-20 h-20 object-cover rounded-lg border"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Napomene
                  </label>
                  <textarea
                    value={newPlayer.notes || ''}
                    onChange={(e) => setNewPlayer(prev => ({ ...prev, notes: e.target.value }))}
                    className="input-field"
                    rows={3}
                    placeholder="Dodajte napomene o igraču..."
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => {
                      setIsAddingPlayer(false);
                      setEditingPlayer(null);
                      setNewPlayer({
                        name: '',
                        number: '',
                        position: 'defender',
                        birthDate: '',
                        height: 0,
                        weight: 0,
                        preferredFoot: 'right',
                        email: '',
                        phone: '',
                        notes: ''
                      });
                    }}
                    className="btn-secondary"
                  >
                    Odustani
                  </button>
                  <button
                    onClick={editingPlayer ? handleSaveEdit : handleAddPlayer}
                    className="btn-primary flex items-center"
                    disabled={!newPlayer.name || !newPlayer.number || !newPlayer.birthDate}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingPlayer ? 'Spremi promjene' : 'Dodaj igrača'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerManagement;

