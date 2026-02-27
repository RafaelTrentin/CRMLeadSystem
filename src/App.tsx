import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Search, Plus, Eye, Trash2, Edit2, X, MessageCircle, DollarSign, TrendingUp } from 'lucide-react';

const CRMLeadSystem = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    {
      id: 1,
      email: 'ti@mxdobrasil.com.br',
      password: 'Teste123',
      role: 'admin', // 'admin' ou 'user'
      createdAt: new Date().toISOString()
    }
  ]);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [leads, setLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('todos');
  const [filterOrigin, setFilterOrigin] = useState('todos');
  const [filterDateRange, setFilterDateRange] = useState('todos');
  const [filterStartDate, setFilterStartDate] = useState('');
  const [filterEndDate, setFilterEndDate] = useState('');

  const [reportRangeType, setReportRangeType] = useState('total'); // 'total', 'mes', '7dias', '30dias', 'periodo'
  const [reportStartDate, setReportStartDate] = useState('');
  const [reportEndDate, setReportEndDate] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusModalType, setStatusModalType] = useState(null);
  const [statusModalLead, setStatusModalLead] = useState(null);
  const [selectedLeads, setSelectedLeads] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [leadToDelete, setLeadToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState('single'); // 'single' ou 'bulk'

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const stages = ['Lead', 'Orçamento', 'Negócio fechado', 'Perdido'];
  
  const stageColors = {
    'Lead': '#DBEAFE',
    'Orçamento': '#FEF3C7',
    'Negócio fechado': '#D1FAE5',
    'Perdido': '#FEE2E2'
  };

  const motivosPerdido = [
    'Preço muito alto',
    'Condições de parcelamento',
    'Optou por concorrente',
    'Desistiu da compra',
    'Não atendeu contato',
    'Fora do perfil',
    'Outro motivo'
  ];

  useEffect(() => {
    const sampleLeads = [
      {
        id: 1,
        nome: 'Iverson Barbosaa',
        telefone: '(55) 98985-2008',
        estado: 'Maranhão',
        cidade: 'Bom Jesus',
        mensagem: 'Gostaria de informações sobre o produto MooCollar S1',
        paginaProduto: 'MooCollar S1 - Página Principal',
        origem: 'Site',
        dataConsulta: '2026-01-16 08:38:17',
        estagio: 'Lead',
        valorOrcamento: null,
        valorFechado: null,
        motivoPerdido: null,
        observacoes: '',
        historico: [
          {
            estagio: 'Lead',
            data: '2026-01-16 08:38:17',
            observacao: 'Lead criado via formulário do site - Página: MooCollar S1'
          }
        ]
      },
      {
        id: 2,
        nome: 'Maria Silva',
        telefone: '(11) 98765-4321',
        estado: 'São Paulo',
        cidade: 'São Paulo',
        mensagem: 'Preciso de orçamento para distribuição em minha fazenda',
        paginaProduto: 'MooCollar S2 - Distribuidor',
        origem: 'Facebook Ads',
        dataConsulta: '2026-01-15 14:22:10',
        estagio: 'Negócio fechado',
        valorOrcamento: 15000.00,
        valorFechado: 15000.00,
        motivoPerdido: null,
        observacoes: 'Cliente grande potencial. Já possui 200 cabeças de gado.',
        historico: [
          {
            estagio: 'Lead',
            data: '2026-01-15 14:22:10',
            observacao: 'Lead criado'
          },
          {
            estagio: 'Orçamento',
            data: '2026-01-15 16:30:00',
            observacao: 'Mudou para Orçamento - Valor: R$ 15.000,00'
          },
          {
            estagio: 'Negócio fechado',
            data: '2026-01-16 10:15:00',
            observacao: 'Negócio fechado - Valor: R$ 15.000,00'
          }
        ]
      },
      {
        id: 3,
        nome: 'João Santos',
        telefone: '(21) 97654-3210',
        estado: 'Rio de Janeiro',
        cidade: 'Rio de Janeiro',
        mensagem: 'Preciso de 50 unidades para meu rebanho',
        paginaProduto: 'MooCollar Pro - Grandes Quantidades',
        origem: 'Google Ads',
        dataConsulta: '2026-01-14 10:15:30',
        estagio: 'Perdido',
        valorOrcamento: 25000.00,
        valorFechado: null,
        motivoPerdido: 'Preço muito alto',
        observacoes: 'Cliente achou o preço acima do orçamento disponível.',
        historico: [
          {
            estagio: 'Lead',
            data: '2026-01-14 10:15:30',
            observacao: 'Lead criado'
          },
          {
            estagio: 'Orçamento',
            data: '2026-01-14 15:20:00',
            observacao: 'Mudou para Orçamento - Valor: R$ 25.000,00'
          },
          {
            estagio: 'Perdido',
            data: '2026-01-15 09:45:00',
            observacao: 'Lead perdido - Motivo: Preço muito alto'
          }
        ]
      },
      {
        id: 4,
        nome: 'Carlos Mendes',
        telefone: '(31) 98888-5555',
        estado: 'Minas Gerais',
        cidade: 'Belo Horizonte',
        mensagem: 'Quero saber mais sobre o sistema de monitoramento',
        paginaProduto: 'MooCollar S1',
        origem: 'Instagram Ads',
        dataConsulta: '2026-01-17 09:15:00',
        estagio: 'Orçamento',
        valorOrcamento: 8500.00,
        valorFechado: null,
        motivoPerdido: null,
        observacoes: 'Aguardando aprovação do sócio.',
        historico: [
          {
            estagio: 'Lead',
            data: '2026-01-17 09:15:00',
            observacao: 'Lead criado'
          },
          {
            estagio: 'Orçamento',
            data: '2026-01-17 11:30:00',
            observacao: 'Mudou para Orçamento - Valor: R$ 8.500,00'
          }
        ]
      }
    ];
    setLeads(sampleLeads);
  }, []);

  const getStageStats = (list = leads) => {
    const stats = {
      'Lead': 0,
      'Orçamento': 0,
      'Negócio fechado': 0,
      'Perdido': 0
    };
    
    list.forEach(lead => {
      if (stats.hasOwnProperty(lead.estagio)) {
        stats[lead.estagio]++;
      }
    });
    
    return stats;
  };

  const getFinancialStats = (list = leads) => {
    let totalFechado = 0;
    let countFechado = 0;
    let totalOrcamento = 0;
    let countOrcamento = 0;
    
    list.forEach(lead => {
      if (lead.estagio === 'Negócio fechado' && lead.valorFechado) {
        totalFechado += parseFloat(lead.valorFechado);
        countFechado++;
      }
      if (lead.estagio === 'Orçamento' && lead.valorOrcamento) {
        totalOrcamento += parseFloat(lead.valorOrcamento);
        countOrcamento++;
      }
    });
    
    return { 
      totalFechado, 
      countFechado, 
      ticketMedio: countFechado > 0 ? totalFechado / countFechado : 0,
      totalOrcamento,
      countOrcamento,
      ticketMedioOrcamento: countOrcamento > 0 ? totalOrcamento / countOrcamento : 0
    };
  };

  const getLostReasons = (list = leads) => {
    const reasons = {};
    list.forEach(lead => {
      if (lead.estagio === 'Perdido' && lead.motivoPerdido) {
        reasons[lead.motivoPerdido] = (reasons[lead.motivoPerdido] || 0) + 1;
      }
    });
    return Object.entries(reasons).map(([name, value]) => ({ name, value }));
  };

  const stats = getStageStats();
  const financialStats = getFinancialStats();
  const lostReasons = getLostReasons();
  const totalLeads = leads.length;

  const pieData = stages.map(stage => ({
    name: stage,
    value: stats[stage]
  })).filter(item => item.value > 0);

  const COLORS = {
    'Lead': '#3B82F6',
    'Orçamento': '#F59E0B', 
    'Negócio fechado': '#10B981',
    'Perdido': '#EF4444'
  };
  
  const LOST_COLORS = ['#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16', '#22C55E', '#6366F1'];

  const getBarChartData = (list = leads) => {
    const dateMap = {};
    list.forEach(lead => {
      const date = lead.dataConsulta.split(' ')[0];
      if (!dateMap[date]) {
        dateMap[date] = { 
          date, 
          novosLeads: 0, 
          orcamentos: 0, 
          fechados: 0, 
          perdidos: 0 
        };
      }
      
      // Conta o estágio atual de cada lead
      if (lead.estagio === 'Lead') {
        dateMap[date].novosLeads++;
      } else if (lead.estagio === 'Orçamento') {
        dateMap[date].orcamentos++;
      } else if (lead.estagio === 'Negócio fechado') {
        dateMap[date].fechados++;
      } else if (lead.estagio === 'Perdido') {
        dateMap[date].perdidos++;
      }
    });
    return Object.values(dateMap).sort((a, b) => a.date.localeCompare(b.date));
  };

  const filterLeadsByDate = (list, mode, startDateStr, endDateStr) => {
    return list.filter(lead => {
      let matchesDate = true;

      const leadDate = new Date(lead.dataConsulta);
      if (isNaN(leadDate)) return false;

      if (mode && mode !== 'todos') {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        switch (mode) {
          case 'hoje': {
            matchesDate = leadDate >= today;
            break;
          }
          case '7dias': {
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            matchesDate = leadDate >= weekAgo;
            break;
          }
          case '30dias': {
            const monthAgo = new Date(today);
            monthAgo.setDate(monthAgo.getDate() - 30);
            matchesDate = leadDate >= monthAgo;
            break;
          }
          case 'mes': {
            const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            matchesDate = leadDate >= firstDayOfMonth;
            break;
          }
          case 'periodo': {
            if (startDateStr) {
              const start = new Date(startDateStr + 'T00:00:00');
              if (!isNaN(start)) {
                matchesDate = matchesDate && leadDate >= start;
              }
            }
            if (endDateStr) {
              const end = new Date(endDateStr + 'T23:59:59');
              if (!isNaN(end)) {
                matchesDate = matchesDate && leadDate <= end;
              }
            }
            break;
          }
        }
      }

      return matchesDate;
    });
  };

  const filteredLeads = filterLeadsByDate(leads, filterDateRange, filterStartDate, filterEndDate).filter(lead => {
    const matchesSearch = lead.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.telefone.includes(searchTerm) ||
                         (lead.cidade && lead.cidade.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (lead.estado && lead.estado.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (lead.paginaProduto && lead.paginaProduto.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStage = filterStage === 'todos' || lead.estagio === filterStage;
    
    const matchesOrigin = filterOrigin === 'todos' || lead.origem === filterOrigin;

    return matchesSearch && matchesStage && matchesOrigin;
  });

  const origens = ['Site', 'Facebook Ads', 'Google Ads', 'Instagram Ads', 'LinkedIn Ads', 'TikTok Ads', 'Outro'];
  const origensDisponiveis = [...new Set(leads.map(l => l.origem).filter(Boolean))];
  
  const toggleLeadSelection = (leadId) => {
    setSelectedLeads(prev => 
      prev.includes(leadId) 
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    );
  };

  const selectAllLeads = () => {
    if (selectedLeads.length === filteredLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(filteredLeads.map(l => l.id));
    }
  };

  const handleBulkDelete = () => {
    setDeleteType('bulk');
    setShowDeleteConfirm(true);
  };

  const handleBulkStageChange = (newStage) => {
    // Regra de negócio: leads já fechados não podem voltar para Orçamento
    if (newStage === 'Orçamento') {
      const hasClosedLead = leads.some(
        (l) => selectedLeads.includes(l.id) && l.estagio === 'Negócio fechado'
      );
      if (hasClosedLead) {
        alert('Leads já marcados como "Negócio fechado" não podem voltar para "Orçamento". Remova-os da seleção.');
        return;
      }
    }

    if (window.confirm(`Alterar ${selectedLeads.length} leads para "${newStage}"?`)) {
      const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
      setLeads(leads.map(l => {
        if (selectedLeads.includes(l.id)) {
          return {
            ...l,
            estagio: newStage,
            historico: [...l.historico, {
              estagio: newStage,
              data: now,
              observacao: `Mudança em massa para ${newStage}`
            }]
          };
        }
        return l;
      }));
      setSelectedLeads([]);
      setShowBulkActions(false);
    }
  };

  const handleAddLead = (newLead) => {
    console.log('handleAddLead chamado com:', newLead);
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const lead = {
      ...newLead,
      id: Math.max(0, ...leads.map(l => l.id)) + 1,
      dataConsulta: now,
      valorFechado: null,
      motivoPerdido: null,
      historico: [
        {
          estagio: 'Lead',
          data: now,
          observacao: 'Lead criado manualmente'
        }
      ]
    };
    
    console.log('Lead criado:', lead);
    console.log('Leads antes:', leads.length);
    
    setLeads([...leads, lead]);
    setShowAddModal(false);
    showNotification('Lead adicionado com sucesso!', 'success');
    
    console.log('Leads depois:', [...leads, lead].length);
  };

  const handleUpdateLead = (updatedLead) => {
    setLeads(leads.map(l => l.id === updatedLead.id ? updatedLead : l));
    if (selectedLead && selectedLead.id === updatedLead.id) {
      setSelectedLead(updatedLead);
    }
    setEditMode(false);
  };

  const handleDeleteLead = (leadId) => {
    setLeadToDelete(leadId);
    setDeleteType('single');
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteType === 'single' && leadToDelete) {
      const newLeads = leads.filter(l => l.id !== leadToDelete);
      setLeads(newLeads);
      
      if (selectedLead && selectedLead.id === leadToDelete) {
        setSelectedLead(null);
        setActiveView('leads');
      }
      
      setSelectedLeads(selectedLeads.filter(id => id !== leadToDelete));
      showNotification('Lead excluído com sucesso!', 'success');
    } else if (deleteType === 'bulk') {
      const count = selectedLeads.length;
      setLeads(leads.filter(l => !selectedLeads.includes(l.id)));
      setSelectedLeads([]);
      setShowBulkActions(false);
      showNotification(`${count} lead(s) excluído(s) com sucesso!`, 'success');
    }
    
    setShowDeleteConfirm(false);
    setLeadToDelete(null);
  };

  // Calcula duração entre duas datas e devolve string amigável em PT-BR
  const formatDuration = (startDate, endDate) => {
    const diffMs = endDate - startDate;
    if (isNaN(diffMs) || diffMs <= 0) return 'menos de 1 minuto';

    let totalMinutes = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMinutes / (60 * 24));
    totalMinutes -= days * 60 * 24;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    const parts = [];
    if (days > 0) parts.push(`${days} dia${days > 1 ? 's' : ''}`);
    if (hours > 0) parts.push(`${hours} hora${hours > 1 ? 's' : ''}`);
    if (minutes > 0) parts.push(`${minutes} minuto${minutes > 1 ? 's' : ''}`);

    return parts.join(', ');
  };

  const handleWhatsAppClick = (phone) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  };

  const changeLeadStage = (leadId, newStage, additionalData = {}) => {
    const currentLead = leads.find(l => l.id === leadId);
    const nowDate = new Date();
    const now = nowDate.toISOString().slice(0, 19).replace('T', ' ');
    
    let observacao = `Mudou para ${newStage}`;
    let leadDurationNote = '';

    // Se o lead estava em "Lead", registramos quanto tempo ficou nesse estágio
    if (currentLead && currentLead.estagio === 'Lead') {
      const historicoLead = (currentLead.historico || []).filter(h => h.estagio === 'Lead');
      const ultimaEntradaLead = historicoLead.length > 0 ? historicoLead[historicoLead.length - 1] : null;
      const inicioLeadStr = (ultimaEntradaLead && ultimaEntradaLead.data) || currentLead.dataConsulta;
      const inicioLeadDate = new Date(inicioLeadStr);

      if (!isNaN(inicioLeadDate)) {
        const duracao = formatDuration(inicioLeadDate, nowDate);
        leadDurationNote = ` Tempo no estágio Lead: ${duracao}.`;
      }
    }
    
    if (newStage === 'Negócio fechado' && additionalData.valorFechado) {
      observacao = `Negócio fechado - Valor: R$ ${parseFloat(additionalData.valorFechado).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    } else if (newStage === 'Orçamento' && additionalData.valorOrcamento) {
      observacao = `Mudou para Orçamento - Valor: R$ ${parseFloat(additionalData.valorOrcamento).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    } else if (newStage === 'Perdido' && additionalData.motivoPerdido) {
      observacao = `Lead perdido - Motivo: ${additionalData.motivoPerdido}`;
    }

    // Se calculamos duração em Lead, anexamos no texto da observação
    if (leadDurationNote) {
      observacao += leadDurationNote;
    }
    
    const novoHistorico = {
      estagio: newStage,
      data: now,
      observacao: observacao
    };
    
    const updatedLead = {
      ...currentLead,
      estagio: newStage,
      ...additionalData,
      historico: [...(currentLead.historico || []), novoHistorico]
    };
    
    setLeads(leads.map(l => l.id === leadId ? updatedLead : l));
    
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(updatedLead);
    }
  };

  const handleStatusChange = (leadId, newStage) => {
    // Regra: após "Negócio fechado", não pode voltar para "Orçamento"
    const currentLead = leads.find(l => l.id === leadId);
    if (currentLead && currentLead.estagio === 'Negócio fechado' && newStage === 'Orçamento') {
      alert('Um lead já marcado como "Negócio fechado" não pode voltar para "Orçamento".');
      return;
    }

    if (newStage === 'Orçamento' || newStage === 'Negócio fechado' || newStage === 'Perdido') {
      setStatusModalType(newStage);
      setStatusModalLead(leadId);
      setShowStatusModal(true);
    } else {
      changeLeadStage(leadId, newStage);
    }
  };

  const handleStatusModalSubmit = (data) => {
  if (statusModalLead && statusModalType) {
    let additionalData = {};

    // Direcionamos o valor para o campo correto no banco de dados local
    if (statusModalType === 'Orçamento') {
      // 'data.valor' vem do campo que preenchemos no modal
      additionalData = { valorOrcamento: data.valor };
    } else if (statusModalType === 'Negócio fechado') {
      additionalData = { valorFechado: data.valorFechado };
    } else if (statusModalType === 'Perdido') {
      additionalData = { motivoPerdido: data.motivoPerdido };
    }

    // Chama a função principal de mudança de estágio com os novos dados
    changeLeadStage(statusModalLead, statusModalType, additionalData);
    
    // Fecha o modal e limpa os estados de controle
    setShowStatusModal(false);
    setStatusModalType(null);
    setStatusModalLead(null);
  }
};

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    const found = users.find(
      (u) => u.email.toLowerCase() === loginEmail.toLowerCase() && u.password === loginPassword
    );

    if (!found) {
      setLoginError('Credenciais inválidas. Verifique email e senha.');
      return;
    }

    setCurrentUser({ id: found.id, email: found.email, role: found.role });
    setLoginEmail('');
    setLoginPassword('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('dashboard');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-gray-100 p-8 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">CRM - Gestão de Leads</h1>
            <p className="text-sm text-gray-500 mt-1">
              Acesse com seu email e senha para continuar.
            </p>
          </div>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="seuemail@empresa.com.br"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Digite sua senha"
                required
              />
            </div>
            {loginError && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {loginError}
              </div>
            )}
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">CRM - Gestão de Leads</h1>
              <p className="text-xs text-gray-500">
                Logado como {currentUser.email} ({currentUser.role === 'admin' ? 'Administrador' : 'Usuário'})
              </p>
            </div>
            <div className="flex gap-4 items-center">
              <button
                onClick={() => {
                  setActiveView('dashboard');
                  setSelectedLead(null);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'dashboard' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setActiveView('leads');
                  setSelectedLead(null);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'leads' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Leads
              </button>
              <button
                onClick={() => {
                  setActiveView('reports');
                  setSelectedLead(null);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'reports' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Relatórios
              </button>
              {currentUser.role === 'admin' && (
                <button
                  onClick={() => {
                    setActiveView('users');
                    setSelectedLead(null);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeView === 'users' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Usuários
                </button>
              )}
              <button
                onClick={handleLogout}
                className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeView === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stages.map((stage) => (
                <div key={stage} className="bg-white rounded-lg p-4 shadow-sm border" style={{backgroundColor: stageColors[stage]}}>
                  <div className="text-sm text-gray-600 mb-1">{stage}</div>
                  <div className="text-3xl font-bold text-gray-900">{stats[stage]}</div>
                  <button 
                    onClick={() => {
                      setFilterStage(stage);
                      setActiveView('leads');
                    }}
                    className="text-xs text-blue-600 hover:underline mt-1"
                  >
                    Todos &gt;
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm opacity-90">Valor Total Fechado</div>
                  <DollarSign className="w-8 h-8 opacity-80" />
                </div>
                <div className="text-3xl font-bold">
                  R$ {financialStats.totalFechado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-sm opacity-90 mt-1">{financialStats.countFechado} negócios fechados</div>
              </div>

              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm opacity-90">Orçamentos em Aberto</div>
                  <DollarSign className="w-8 h-8 opacity-80" />
                </div>
                <div className="text-3xl font-bold">
                  R$ {financialStats.totalOrcamento.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-sm opacity-90 mt-1">{financialStats.countOrcamento} orçamentos pendentes</div>
              </div>

              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm opacity-90">Ticket Médio</div>
                  <TrendingUp className="w-8 h-8 opacity-80" />
                </div>
                <div className="text-3xl font-bold">
                  R$ {financialStats.ticketMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-sm opacity-90 mt-1">Por negócio fechado</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm opacity-90">Taxa de Conversão</div>
                  <TrendingUp className="w-8 h-8 opacity-80" />
                </div>
                <div className="text-3xl font-bold">
                  {totalLeads > 0 ? ((stats['Negócio fechado'] / totalLeads) * 100).toFixed(1) : 0}%
                </div>
                <div className="text-sm opacity-90 mt-1">{stats['Negócio fechado']} de {totalLeads} leads</div>
              </div>

              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg p-6 text-white shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm opacity-90">Pipeline Total</div>
                  <TrendingUp className="w-8 h-8 opacity-80" />
                </div>
                <div className="text-3xl font-bold">
                  R$ {(financialStats.totalFechado + financialStats.totalOrcamento).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-sm opacity-90 mt-1">Fechados + Orçamentos</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h2 className="text-lg font-semibold mb-4">Distribuição de Leads</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="text-center mt-2">
                  <div className="text-2xl font-bold">Total {totalLeads}</div>
                </div>
                <div className="flex flex-wrap gap-3 justify-center mt-4">
                  {stages.map((stage) => (
                    <div key={stage} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded" style={{backgroundColor: COLORS[stage]}}></div>
                      <span className="text-xs text-gray-600">{stage}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm border">
                <h2 className="text-lg font-semibold mb-4">Motivos de Perda</h2>
                {lostReasons.length > 0 ? (
                  <>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={lostReasons}
                          cx="50%"
                          cy="50%"
                          outerRadius={120}
                          dataKey="value"
                          label={(entry) => `${entry.name}: ${entry.value}`}
                        >
                          {lostReasons.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={LOST_COLORS[index % LOST_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 space-y-2">
                      {lostReasons.map((reason, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded" style={{backgroundColor: LOST_COLORS[idx]}}></div>
                            <span className="text-gray-700">{reason.name}</span>
                          </div>
                          <span className="font-semibold text-gray-900">{reason.value}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-64 text-gray-400">
                    Nenhum lead perdido ainda
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Evolução de Leads por Data</h2>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString('pt-BR')}</span>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={getBarChartData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="novosLeads" name="Novos Leads" fill="#3B82F6" stackId="a" />
                  <Bar dataKey="orcamentos" name="Orçamentos" fill="#F59E0B" stackId="a" />
                  <Bar dataKey="fechados" name="Fechados" fill="#10B981" stackId="a" />
                  <Bar dataKey="perdidos" name="Perdidos" fill="#EF4444" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 text-center mt-2">
                Distribuição de leads criados por data e seu status atual
              </p>
            </div>
          </div>
        )}

        {activeView === 'reports' && (
          <ReportsView
            leads={leads}
            stages={stages}
            stageColors={stageColors}
            getStageStats={getStageStats}
            getFinancialStats={getFinancialStats}
            getLostReasons={getLostReasons}
            reportRangeType={reportRangeType}
            setReportRangeType={setReportRangeType}
            reportStartDate={reportStartDate}
            setReportStartDate={setReportStartDate}
            reportEndDate={reportEndDate}
            setReportEndDate={setReportEndDate}
            filterLeadsByDate={filterLeadsByDate}
          />
        )}

        {activeView === 'leads' && !selectedLead && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[220px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Buscar por nome, email ou telefone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-xs text-gray-500 mb-1">Estágio</label>
              <select
                value={filterStage}
                onChange={(e) => setFilterStage(e.target.value)}
                className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="todos">Todos os estágios</option>
                {stages.map(stage => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>
              </div>
              <div className="flex flex-col">
                <label className="text-xs text-gray-500 mb-1">Período de entrada</label>
                <div className="flex gap-2">
                  <select
                    value={filterDateRange}
                    onChange={(e) => setFilterDateRange(e.target.value)}
                    className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="todos">Todos</option>
                    <option value="hoje">Hoje</option>
                    <option value="7dias">Últimos 7 dias</option>
                    <option value="30dias">Últimos 30 dias</option>
                    <option value="mes">Este mês</option>
                    <option value="periodo">Período personalizado</option>
                  </select>
                  {filterDateRange === 'periodo' && (
                    <>
                      <input
                        type="date"
                        value={filterStartDate}
                        onChange={(e) => setFilterStartDate(e.target.value)}
                        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="date"
                        value={filterEndDate}
                        onChange={(e) => setFilterEndDate(e.target.value)}
                        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </>
                  )}
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Novo Lead
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-md border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
                        onChange={selectAllLeads}
                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contato</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Localização</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Origem</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Página</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estágio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredLeads.map(lead => (
                    <tr key={lead.id} className={`hover:bg-gray-50 ${selectedLeads.includes(lead.id) ? 'bg-blue-50' : ''}`}>
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedLeads.includes(lead.id)}
                          onChange={() => toggleLeadSelection(lead.id)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{lead.nome}</div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleWhatsAppClick(lead.telefone)}
                          className="text-sm text-green-600 hover:underline flex items-center gap-1"
                        >
                          <MessageCircle className="w-3 h-3" />
                          {lead.telefone}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div>{lead.cidade || '-'}</div>
                        <div className="text-xs text-gray-500">{lead.estado || '-'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
                          {lead.origem || 'Não informado'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 max-w-[200px] truncate" title={lead.paginaProduto}>
                        {lead.paginaProduto || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full" 
                              style={{backgroundColor: stageColors[lead.estagio]}}>
                          {lead.estagio}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        <div>{new Date(lead.dataConsulta).toLocaleDateString('pt-BR')}</div>
                        <div className="text-xs text-gray-500">{new Date(lead.dataConsulta).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedLead(lead);
                              setActiveView('detail');
                            }}
                            className="text-blue-600 hover:text-blue-800 p-1"
                            title="Ver detalhes"
                            type="button"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="text-red-600 hover:text-red-800 p-1"
                            title="Excluir"
                            type="button"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredLeads.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-lg mb-2">Nenhum lead encontrado</p>
                  <p className="text-sm">Tente ajustar os filtros ou adicionar um novo lead</p>
                </div>
              )}
            </div>
          </div>
        )}

        {selectedLead && activeView === 'detail' && (
          <LeadDetailView
            lead={selectedLead}
            onClose={() => {
              setSelectedLead(null);
              setActiveView('leads');
              setEditMode(false);
            }}
            onUpdate={handleUpdateLead}
            onDelete={handleDeleteLead}
            onWhatsApp={handleWhatsAppClick}
            editMode={editMode}
            setEditMode={setEditMode}
            stageColors={stageColors}
            onChangeStage={handleStatusChange}
          />
        )}

        {activeView === 'users' && currentUser.role === 'admin' && (
          <UsersAdminView users={users} setUsers={setUsers} />
        )}

        {showAddModal && (
          <AddLeadModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleAddLead}
          />
        )}

        {showStatusModal && (
          <StatusModal
            type={statusModalType}
            onClose={() => {
              setShowStatusModal(false);
              setStatusModalType(null);
              setStatusModalLead(null);
            }}
            onSubmit={handleStatusModalSubmit}
            motivosPerdido={motivosPerdido}
          />
        )}

        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Confirmar Exclusão</h2>
              <p className="text-gray-600 mb-6">
                {deleteType === 'single' 
                  ? 'Tem certeza que deseja excluir este lead? Esta ação não pode ser desfeita.'
                  : `Tem certeza que deseja excluir ${selectedLeads.length} lead(s) selecionado(s)? Esta ação não pode ser desfeita.`
                }
              </p>
              <div className="flex gap-3">
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
                >
                  Sim, Excluir
                </button>
                <button
                  onClick={() => {
                    setShowDeleteConfirm(false);
                    setLeadToDelete(null);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const StatusModal = ({ type, onClose, onSubmit, motivosPerdido }) => {
  const [valor, setValor] = useState('');
  const [motivo, setMotivo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (type === 'Negócio fechado' || type === 'Orçamento') {
      const valorNumerico = parseFloat(valor);
      if (!valor || valorNumerico <= 0 || isNaN(valorNumerico)) {
        alert('Por favor, informe um valor válido');
        return;
      }
      onSubmit(type === 'Orçamento' ? { valor: valorNumerico } : { valorFechado: valorNumerico });
    } else if (type === 'Perdido') {
      if (!motivo) {
        alert('Por favor, selecione um motivo');
        return;
      }
      onSubmit({ motivoPerdido: motivo });
    }
  };

  const handleConfirm = () => {
    if (type === 'Negócio fechado' || type === 'Orçamento') {
      const valorNumerico = parseFloat(valor);
      if (!valor || valorNumerico <= 0 || isNaN(valorNumerico)) {
        alert('Por favor, informe um valor válido');
        return;
      }
      // Se for orçamento, passamos apenas o 'valor', a função de submit cuida do resto
      onSubmit(type === 'Orçamento' ? { valor: valorNumerico } : { valorFechado: valorNumerico });
    } else if (type === 'Perdido') {
      if (!motivo) {
        alert('Por favor, selecione um motivo');
        return;
      }
      onSubmit({ motivoPerdido: motivo });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            {type === 'Negócio fechado'
              ? 'Negócio Fechado'
              : type === 'Orçamento'
              ? 'Orçamento'
              : 'Lead Perdido'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {type === 'Negócio fechado' || type === 'Orçamento' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {type === 'Negócio fechado'
                  ? 'Valor Total do Pedido *'
                  : 'Valor do Orçamento *'}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">R$</span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  required
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="0,00"
                  autoFocus
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {type === 'Negócio fechado'
                  ? 'Informe o valor total do negócio fechado'
                  : 'Informe o valor proposto no orçamento'}
              </p>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Motivo da Perda *
              </label>
              <select
                required
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                autoFocus
              >
                <option value="">Selecione um motivo...</option>
                {motivosPerdido.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <p className="text-xs text-gray-500 mt-1">Selecione o principal motivo da perda</p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleConfirm}
              className={`flex-1 px-4 py-2 text-white rounded-lg font-medium transition-colors ${
                type === 'Negócio fechado'
                  ? 'bg-green-600 hover:bg-green-700'
                  : type === 'Orçamento'
                  ? 'bg-yellow-500 hover:bg-yellow-600'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              Confirmar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LeadDetailView = ({ lead, onClose, onUpdate, onDelete, onWhatsApp, editMode, setEditMode, stageColors, onChangeStage }) => {
  const [formData, setFormData] = useState(lead);

  useEffect(() => {
    setFormData(lead);
  }, [lead]);

  const handleSave = () => {
    onUpdate(formData);
  };

  const handleChangeStage = (newStage) => {
    onChangeStage(lead.id, newStage);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border">
      <div className="border-b p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-6 h-6" />
            </button>
            <div>
              <div className="text-sm text-gray-500">Lead</div>
              <div className="text-2xl font-bold">{formData.nome}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => handleChangeStage('Orçamento')}
              className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Orçamento
            </button>
            <button 
              onClick={() => handleChangeStage('Negócio fechado')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Negócio Fechado
            </button>
            <button 
              onClick={() => handleChangeStage('Perdido')}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Perdido
            </button>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="inline-flex px-4 py-2 rounded-lg font-medium" style={{backgroundColor: stageColors[formData.estagio]}}>
            Estágio atual: {formData.estagio}
          </div>
          {formData.valorOrcamento && (
            <div className="inline-flex px-4 py-2 rounded-lg font-medium bg-yellow-100 text-yellow-800">
              Orçamento: R$ {parseFloat(formData.valorOrcamento).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
          )}
          {formData.estagio === 'Negócio fechado' && formData.valorFechado && (
            <div className="inline-flex px-4 py-2 rounded-lg font-medium bg-green-100 text-green-800">
              Valor: R$ {parseFloat(formData.valorFechado).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
          )}
          {formData.estagio === 'Perdido' && formData.motivoPerdido && (
            <div className="inline-flex px-4 py-2 rounded-lg font-medium bg-red-100 text-red-800">
              Motivo: {formData.motivoPerdido}
            </div>
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Detalhes</h3>
          {!editMode ? (
            <button
              onClick={() => setEditMode(true)}
              className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Editar
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Salvar
              </button>
              <button
                onClick={() => {
                  setFormData(lead);
                  setEditMode(false);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <DetailField
            label="Página do Produto"
            value={formData.paginaProduto}
            editMode={editMode}
            onChange={(v) => setFormData({...formData, paginaProduto: v})}
          />
          <DetailField
            label="Origem do Lead"
            value={formData.origem || 'Não informado'}
            editMode={editMode}
            onChange={(v) => setFormData({...formData, origem: v})}
          />
          <DetailField
            label="Hora da Consulta"
            value={new Date(formData.dataConsulta).toLocaleString('pt-BR')}
            editMode={false}
          />
          <div className="col-span-2">
            <DetailField
              label="Mensagem do Cliente"
              value={formData.mensagem}
              editMode={editMode}
              onChange={(v) => setFormData({...formData, mensagem: v})}
              multiline
            />
          </div>
          <div className="col-span-2">
            <DetailField
              label="Observações Internas"
              value={formData.observacoes || ''}
              editMode={editMode}
              onChange={(v) => setFormData({...formData, observacoes: v})}
              multiline
              placeholder="Adicione observações sobre este lead..."
            />
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-4">Informações do Cliente</h3>
          <div className="grid grid-cols-2 gap-4">
            <DetailField
              label="Nome Completo"
              value={formData.nome}
              editMode={editMode}
              onChange={(v) => setFormData({...formData, nome: v})}
            />
            <div>
              <DetailField
                label="Telefone/WhatsApp"
                value={formData.telefone}
                editMode={editMode}
                onChange={(v) => setFormData({...formData, telefone: v})}
              />
              {!editMode && (
                <button
                  onClick={() => onWhatsApp(formData.telefone)}
                  className="mt-2 text-sm text-green-600 hover:underline flex items-center gap-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  Abrir no WhatsApp
                </button>
              )}
            </div>
            <DetailField
              label="Estado"
              value={formData.estado || '-'}
              editMode={editMode}
              onChange={(v) => setFormData({...formData, estado: v})}
            />
            <DetailField
              label="Cidade"
              value={formData.cidade || '-'}
              editMode={editMode}
              onChange={(v) => setFormData({...formData, cidade: v})}
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t">
          <h3 className="text-lg font-semibold mb-4">Histórico de Status</h3>
          <div className="space-y-3">
            {formData.historico && formData.historico.length > 0 ? (
              [...formData.historico].reverse().map((item, index) => (
                <div key={index} className="flex gap-4 items-start p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex-shrink-0">
                    <div className={`w-3 h-3 rounded-full mt-1 ${
                      item.estagio === 'Lead' ? 'bg-blue-500' :
                      item.estagio === 'Orçamento' ? 'bg-yellow-500' :
                      item.estagio === 'Negócio fechado' ? 'bg-green-500' :
                      'bg-red-500'
                    }`}></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-semibold text-sm ${
                        item.estagio === 'Lead' ? 'text-blue-700' :
                        item.estagio === 'Orçamento' ? 'text-yellow-700' :
                        item.estagio === 'Negócio fechado' ? 'text-green-700' :
                        'text-red-700'
                      }`}>
                        {item.estagio}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(item.data).toLocaleString('pt-BR')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{item.observacao}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">Nenhum histórico disponível</p>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t">
          <button
            onClick={() => onDelete(lead.id)}
            className="flex items-center gap-2 text-red-600 hover:text-red-800"
          >
            <Trash2 className="w-5 h-5" />
            Excluir Lead
          </button>
        </div>
      </div>
    </div>
  );
};

const ReportsView = ({
  leads,
  stages,
  stageColors,
  getStageStats,
  getFinancialStats,
  getLostReasons,
  reportRangeType,
  setReportRangeType,
  reportStartDate,
  setReportStartDate,
  reportEndDate,
  setReportEndDate,
  filterLeadsByDate
}) => {
  const applyReportFilter = () => {
    if (reportRangeType === 'total') {
      return leads;
    }
    return filterLeadsByDate(leads, reportRangeType === 'periodo' ? 'periodo' : reportRangeType, reportStartDate, reportEndDate);
  };

  const reportLeads = applyReportFilter();
  const reportStats = getStageStats(reportLeads);
  const reportFinancial = getFinancialStats(reportLeads);
  const reportLostReasons = getLostReasons(reportLeads);
  const reportTotalLeads = reportLeads.length;

  const handleExportPdf = () => {
    const content = document.getElementById('report-print-area');
    if (!content) return;

    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Relatório de Leads</title>
          <style>
            body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin: 24px; background: #f3f4f6; }
            h1, h2, h3 { color: #111827; }
            .card-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
            .card { border-radius: 12px; padding: 16px; color: #111827; }
            .card h3 { font-size: 13px; margin: 0 0 8px 0; opacity: .8; }
            .card .value { font-size: 22px; font-weight: 700; }
            .section { background: #ffffff; border-radius: 16px; padding: 20px; margin-bottom: 24px; border: 1px solid #e5e7eb; }
            .tag { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 11px; background: #e5e7eb; color: #374151; margin-right: 8px; }
            table { width: 100%; border-collapse: collapse; font-size: 13px; }
            th, td { padding: 8px 6px; border-bottom: 1px solid #e5e7eb; text-align: left; }
            th { background: #f9fafb; font-weight: 600; font-size: 11px; text-transform: uppercase; color: #6b7280; }
          </style>
        </head>
        <body>
          ${content.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const formatCurrency = (value) =>
    `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

  const [reportType, setReportType] = useState('fechados'); // 'fechados' | 'orcamentos' | 'ticket' | 'motivos'

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-4 shadow-sm border flex flex-wrap gap-4 items-end justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Relatórios</h2>
          <p className="text-sm text-gray-500">
            Gere relatórios consolidados por período com visão dos valores, estágios e motivos de perda.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1">Período do relatório</label>
            <select
              value={reportRangeType}
              onChange={(e) => setReportRangeType(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]"
            >
              <option value="total">Total (todos os leads)</option>
              <option value="mes">Este mês</option>
              <option value="7dias">Últimos 7 dias</option>
              <option value="30dias">Últimos 30 dias</option>
              <option value="periodo">Período personalizado</option>
            </select>
          </div>
          {reportRangeType === 'periodo' && (
            <>
              <div className="flex flex-col">
                <label className="text-xs text-gray-500 mb-1">Data inicial</label>
                <input
                  type="date"
                  value={reportStartDate}
                  onChange={(e) => setReportStartDate(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-xs text-gray-500 mb-1">Data final</label>
                <input
                  type="date"
                  value={reportEndDate}
                  onChange={(e) => setReportEndDate(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          )}
          <div className="flex flex-col">
            <label className="text-xs text-gray-500 mb-1">Tipo de relatório</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[190px]"
            >
              <option value="fechados">Valor total fechado</option>
              <option value="orcamentos">Orçamentos em aberto</option>
              <option value="ticket">Ticket médio (fechados)</option>
              <option value="motivos">Motivos de perda</option>
            </select>
          </div>
          <button
            type="button"
            onClick={handleExportPdf}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
          >
            Exportar PDF
          </button>
        </div>
      </div>

      <div id="report-print-area" className="space-y-6">
        {(reportType === 'fechados' ||
          reportType === 'orcamentos' ||
          reportType === 'ticket') && (
          <div className="section bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {reportType === 'fechados' && 'Relatório de Negócios Fechados'}
                  {reportType === 'orcamentos' && 'Relatório de Orçamentos em Aberto'}
                  {reportType === 'ticket' && 'Relatório de Ticket Médio'}
                </h2>
                <p className="text-xs text-gray-500">
                  {reportRangeType === 'total'
                    ? 'Todos os leads cadastrados no sistema.'
                    : `Período aplicado ao relatório. Total de leads considerados: ${reportTotalLeads}.`}
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">Gerado em</div>
                <div className="text-sm text-gray-700">
                  {new Date().toLocaleString('pt-BR')}
                </div>
              </div>
            </div>

            {reportType === 'fechados' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                  <h3 className="text-xs uppercase tracking-wide opacity-80">
                    Valor Total Fechado
                  </h3>
                  <div className="value">
                    {formatCurrency(reportFinancial.totalFechado)}
                  </div>
                  <div className="text-xs opacity-80 mt-1">
                    {reportFinancial.countFechado} negócios fechados
                  </div>
                </div>
                <div className="card bg-white text-gray-900 border border-green-100">
                  <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                    Leads por estágio
                  </h3>
                  <div className="space-y-2 text-sm">
                    {stages.map((stage) => (
                      <div
                        key={stage}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full inline-block"
                            style={{ backgroundColor: stageColors[stage] }}
                          ></span>
                          <span className="text-gray-700">{stage}</span>
                        </div>
                        <span className="font-semibold text-gray-900">
                          {reportStats[stage] || 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {reportType === 'orcamentos' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
                  <h3 className="text-xs uppercase tracking-wide opacity-80">
                    Orçamentos em Aberto
                  </h3>
                  <div className="value">
                    {formatCurrency(reportFinancial.totalOrcamento)}
                  </div>
                  <div className="text-xs opacity-80 mt-1">
                    {reportFinancial.countOrcamento} orçamentos pendentes
                  </div>
                </div>
                <div className="card bg-white text-gray-900 border border-yellow-100">
                  <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                    Proporção por estágio
                  </h3>
                  <div className="space-y-2 text-sm">
                    {stages.map((stage) => (
                      <div
                        key={stage}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full inline-block"
                            style={{ backgroundColor: stageColors[stage] }}
                          ></span>
                          <span className="text-gray-700">{stage}</span>
                        </div>
                        <span className="font-semibold text-gray-900">
                          {reportStats[stage] || 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {reportType === 'ticket' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                  <h3 className="text-xs uppercase tracking-wide opacity-80">
                    Ticket Médio (Negócios Fechados)
                  </h3>
                  <div className="value">
                    {formatCurrency(reportFinancial.ticketMedio || 0)}
                  </div>
                  <div className="text-xs opacity-80 mt-1">
                    Baseado em {reportFinancial.countFechado} negócios fechados
                  </div>
                </div>
                <div className="card bg-white text-gray-900 border border-blue-100">
                  <h3 className="text-xs uppercase tracking-wide text-gray-500 mb-2">
                    Detalhes adicionais
                  </h3>
                  <p className="text-sm text-gray-600">
                    Este relatório considera apenas os leads com estágio atual
                    &quot;Negócio fechado&quot; dentro do período selecionado.
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Valor total fechado no período:{' '}
                    <span className="font-semibold">
                      {formatCurrency(reportFinancial.totalFechado)}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {reportType === 'motivos' && (
          <div className="section bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Relatório de Motivos de Perda
                </h2>
                <p className="text-xs text-gray-500">
                  Distribuição dos motivos de perda para os leads considerados no período.
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">Gerado em</div>
                <div className="text-sm text-gray-700">
                  {new Date().toLocaleString('pt-BR')}
                </div>
              </div>
            </div>

            {reportLostReasons.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    <th>Motivo</th>
                    <th>Quantidade</th>
                  </tr>
                </thead>
                <tbody>
                  {reportLostReasons.map((reason, idx) => (
                    <tr key={idx}>
                      <td>{reason.name}</td>
                      <td>{reason.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-xs text-gray-500">
                Não há leads perdidos no período selecionado.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const UsersAdminView = ({ users, setUsers }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');

  const handleAddUser = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Preencha email e senha para o novo usuário.');
      return;
    }

    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setError('Já existe um usuário cadastrado com este email.');
      return;
    }

    const newUser = {
      id: Math.max(0, ...users.map((u) => u.id)) + 1,
      email,
      password,
      role,
      createdAt: new Date().toISOString()
    };

    setUsers([...users, newUser]);
    setEmail('');
    setPassword('');
    setRole('user');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg p-4 shadow-sm border flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Gerenciamento de Usuários</h2>
          <p className="text-sm text-gray-500">
            Apenas administradores podem acessar esta página e cadastrar novos usuários.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Cadastrar novo usuário
          </h3>
          <form className="space-y-4" onSubmit={handleAddUser}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="usuario@empresa.com.br"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Senha inicial"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Perfil de acesso
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="user">Usuário normal</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {error}
              </div>
            )}
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              Adicionar Usuário
            </button>
          </form>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Usuários cadastrados
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Email
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Perfil
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                  Criado em
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-3 py-2">{u.email}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        u.role === 'admin'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {u.role === 'admin' ? 'Administrador' : 'Usuário'}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-xs text-gray-500">
                    {u.createdAt
                      ? new Date(u.createdAt).toLocaleString('pt-BR')
                      : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const DetailField = ({ label, value, editMode, onChange, multiline, placeholder }) => {
  return (
    <div className="border rounded-lg p-3">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      {editMode && onChange ? (
        multiline ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder={placeholder}
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={placeholder}
          />
        )
      ) : (
        <div className="text-sm text-gray-900">{value || '-'}</div>
      )}
    </div>
  );
};

const AddLeadModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    estado: '',
    cidade: '',
    mensagem: '',
    paginaProduto: '',
    origem: 'Site',
    observacoes: '',
    estagio: 'Lead'
  });
  const [error, setError] = useState('');

  const handleAddClick = () => {
    setError('');
    
    if (!formData.nome || !formData.telefone) {
      setError('Por favor, preencha Nome e Telefone (campos obrigatórios)');
      return;
    }
    
    console.log('Adicionando lead:', formData);
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Adicionar Novo Lead</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome Completo *
              </label>
              <input
                type="text"
                required
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="João Silva"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone/WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={formData.telefone}
                onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="(11) 98765-4321"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estado
              </label>
              <input
                type="text"
                value={formData.estado}
                onChange={(e) => setFormData({...formData, estado: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="São Paulo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cidade
              </label>
              <input
                type="text"
                value={formData.cidade}
                onChange={(e) => setFormData({...formData, cidade: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="São Paulo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Página do Produto
              </label>
              <input
                type="text"
                value={formData.paginaProduto}
                onChange={(e) => setFormData({...formData, paginaProduto: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="MooCollar S1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Origem do Lead
              </label>
              <select
                value={formData.origem}
                onChange={(e) => setFormData({...formData, origem: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Site">Site</option>
                <option value="Facebook Ads">Facebook Ads</option>
                <option value="Google Ads">Google Ads</option>
                <option value="Instagram Ads">Instagram Ads</option>
                <option value="LinkedIn Ads">LinkedIn Ads</option>
                <option value="TikTok Ads">TikTok Ads</option>
                <option value="Indicação">Indicação</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mensagem/Necessidade
            </label>
            <textarea
              value={formData.mensagem}
              onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
              rows="3"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite a necessidade ou mensagem do cliente..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Observações Internas
            </label>
            <textarea
              value={formData.observacoes}
              onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
              rows="2"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Observações internas sobre o lead (opcional)..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleAddClick}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              Adicionar Lead
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium transition-colors"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CRMLeadSystem;