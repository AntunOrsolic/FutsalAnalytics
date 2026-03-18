import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Download, 
  Trash2, 
  Eye, 
  Search,
  Filter,
  Calendar,
  File,
  Plus
} from 'lucide-react';

interface DocumentItem {
  id: string;
  name: string;
  type: 'match_report' | 'player_contract' | 'medical_report' | 'training_plan' | 'other';
  url: string;
  uploadedAt: string;
  uploadedBy: string;
  size: string;
  description: string;
  tags: string[];
}

const Documents: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([
    {
      id: '1',
      name: 'Zapisnik utakmice - Dinamo vs Hajduk',
      type: 'match_report',
      url: '/documents/match-report-1.pdf',
      uploadedAt: '2024-01-15',
      uploadedBy: 'Marko Analitičar',
      size: '2.4 MB',
      description: 'Službeni zapisnik utakmice Dinamo Zagreb vs Hajduk Split od 15.01.2024.',
      tags: ['utakmica', 'zapisnik', 'dinamo', 'hajduk']
    },
    {
      id: '2',
      name: 'Ugovor igrača - Marko Kovač',
      type: 'player_contract',
      url: '/documents/contract-kovac.pdf',
      uploadedAt: '2023-07-01',
      uploadedBy: 'Ivan Menadžer',
      size: '1.8 MB',
      description: 'Ugovor o igranju za Marka Kovača za sezonu 2023/24.',
      tags: ['ugovor', 'igrač', 'kovac', '2023/24']
    },
    {
      id: '3',
      name: 'Liječnički izvještaj - Ivan Horvat',
      type: 'medical_report',
      url: '/documents/medical-horvat.pdf',
      uploadedAt: '2024-01-10',
      uploadedBy: 'Dr. Ana Liječnik',
      size: '0.9 MB',
      description: 'Liječnički izvještaj o stanju zdravlja Ivana Horvata.',
      tags: ['liječnički', 'horvat', 'zdravlje']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadData, setUploadData] = useState({
    name: '',
    type: 'match_report' as DocumentItem['type'],
    description: '',
    tags: ''
  });

  const documentTypes = [
    { value: 'all', label: 'Svi dokumenti' },
    { value: 'match_report', label: 'Zapisnik utakmice' },
    { value: 'player_contract', label: 'Ugovor igrača' },
    { value: 'medical_report', label: 'Liječnički izvještaj' },
    { value: 'training_plan', label: 'Plan treninga' },
    { value: 'other', label: 'Ostalo' }
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || doc.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadData(prev => ({ ...prev, name: file.name }));
    }
  };

  const handleUpload = () => {
    if (selectedFile && uploadData.name && uploadData.type) {
      const newDocument: DocumentItem = {
        id: Date.now().toString(),
        name: uploadData.name,
        type: uploadData.type,
        url: URL.createObjectURL(selectedFile),
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'Trenutni korisnik',
        size: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
        description: uploadData.description,
        tags: uploadData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      };
      
      setDocuments(prev => [newDocument, ...prev]);
      setShowUploadForm(false);
      setSelectedFile(null);
      setUploadData({
        name: '',
        type: 'match_report',
        description: '',
        tags: ''
      });
    }
  };

  const deleteDocument = (id: string) => {
    if (window.confirm('Jeste li sigurni da želite obrisati ovaj dokument?')) {
      setDocuments(prev => prev.filter(doc => doc.id !== id));
    }
  };

  const downloadDocument = (doc: DocumentItem) => {
    // Simulacija preuzimanja dokumenta
    const link = document.createElement('a');
    link.href = doc.url;
    link.download = doc.name;
    link.click();
  };

  const getTypeIcon = (type: DocumentItem['type']) => {
    switch (type) {
      case 'match_report':
        return <FileText className="h-5 w-5 text-blue-600" />;
      case 'player_contract':
        return <File className="h-5 w-5 text-green-600" />;
      case 'medical_report':
        return <File className="h-5 w-5 text-red-600" />;
      case 'training_plan':
        return <File className="h-5 w-5 text-purple-600" />;
      default:
        return <File className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeLabel = (type: DocumentItem['type']) => {
    switch (type) {
      case 'match_report':
        return 'Zapisnik utakmice';
      case 'player_contract':
        return 'Ugovor igrača';
      case 'medical_report':
        return 'Liječnički izvještaj';
      case 'training_plan':
        return 'Plan treninga';
      default:
        return 'Ostalo';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Upravljanje dokumentima</h1>
            <p className="text-gray-600">Pregledajte, dodajte i upravljajte dokumentima momčadi</p>
          </div>
          <button
            onClick={() => setShowUploadForm(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Dodaj dokument
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Pretraži dokumente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-field"
          >
            {documentTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          
          <div className="text-sm text-gray-500 flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Ukupno: {filteredDocuments.length}
          </div>
        </div>
      </div>

      {/* Upload Form */}
      {showUploadForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dodaj novi dokument</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Odaberite datoteku *</label>
              <input
                type="file"
                onChange={handleFileSelect}
                className="input-field"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
              />
              {selectedFile && (
                <p className="text-sm text-gray-600 mt-1">
                  Odabrana datoteka: {selectedFile.name} ({(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Naziv dokumenta *</label>
              <input
                type="text"
                value={uploadData.name}
                onChange={(e) => setUploadData(prev => ({ ...prev, name: e.target.value }))}
                className="input-field"
                placeholder="Unesite naziv dokumenta"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tip dokumenta</label>
              <select
                value={uploadData.type}
                onChange={(e) => setUploadData(prev => ({ ...prev, type: e.target.value as DocumentItem['type'] }))}
                className="input-field"
              >
                <option value="match_report">Zapisnik utakmice</option>
                <option value="player_contract">Ugovor igrača</option>
                <option value="medical_report">Liječnički izvještaj</option>
                <option value="training_plan">Plan treninga</option>
                <option value="other">Ostalo</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Opis</label>
              <textarea
                value={uploadData.description}
                onChange={(e) => setUploadData(prev => ({ ...prev, description: e.target.value }))}
                className="input-field"
                rows={3}
                placeholder="Unesite opis dokumenta"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Oznake (odvojene zarezom)</label>
              <input
                type="text"
                value={uploadData.tags}
                onChange={(e) => setUploadData(prev => ({ ...prev, tags: e.target.value }))}
                className="input-field"
                placeholder="npr: utakmica, zapisnik, dinamo"
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={() => setShowUploadForm(false)}
              className="btn-secondary"
            >
              Odustani
            </button>
            <button
              onClick={handleUpload}
              disabled={!selectedFile || !uploadData.name}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Upload className="h-4 w-4 mr-2" />
              Učitaj dokument
            </button>
          </div>
        </div>
      )}

      {/* Documents List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dokument
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tip
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Veličina
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Datum učitavanja
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Učitao
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Akcije
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDocuments.map((document) => (
                <tr key={document.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          {getTypeIcon(document.type)}
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{document.name}</div>
                        <div className="text-sm text-gray-500">{document.description}</div>
                        {document.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {document.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      document.type === 'match_report' ? 'bg-blue-100 text-blue-800' :
                      document.type === 'player_contract' ? 'bg-green-100 text-green-800' :
                      document.type === 'medical_report' ? 'bg-red-100 text-red-800' :
                      document.type === 'training_plan' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {getTypeLabel(document.type)}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{document.size}</td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                      {new Date(document.uploadedAt).toLocaleDateString('hr-HR')}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{document.uploadedBy}</td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => downloadDocument(document)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Preuzmi"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => window.open(document.url, '_blank')}
                        className="text-green-600 hover:text-green-900"
                        title="Pregledaj"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteDocument(document.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Obriši"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-blue-600">{documents.length}</div>
          <div className="text-sm text-gray-600">Ukupno dokumenata</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-green-600">
            {documents.filter(d => d.type === 'match_report').length}
          </div>
          <div className="text-sm text-gray-600">Zapisnika utakmica</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-purple-600">
            {documents.filter(d => d.type === 'player_contract').length}
          </div>
          <div className="text-sm text-gray-600">Ugovora igrača</div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-2xl font-bold text-orange-600">
            {documents.filter(d => d.type === 'medical_report').length}
          </div>
          <div className="text-sm text-gray-600">Liječničkih izvještaja</div>
        </div>
      </div>
    </div>
  );
};

export default Documents;

