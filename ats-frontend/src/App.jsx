import { useState, useEffect } from 'react';
import { TRANSLATIONS } from './translations';

const SAMPLE_RESUME = {
  language: 'pt-br',
  showPhoto: true,
  photo: '/profile.jpg',
  personalInfo: {
    name: 'Alainderson De Souza Barroso',
    title: 'Desenvolvedor Power Platform Pleno',
    email: 'alaindersonsouza@gmail.com',
    phone: '(+55) 61 99272-0914',
    website: 'linkedin.com/in/alaindersondev/',
    location: 'São Carlos, Brasil (Disponível para modelo Remoto)',
    summary: 'Desenvolvedor Power Platform Pleno com mais de 3 anos de sólida trajetória em engenharia de soluções low-code, automação inteligente de processos (BPA/RPA) e integração de ecossistemas corporativos. Especialista na concepção de aplicações complexas utilizando Canvas Apps e Model-driven Apps, com domínio avançado de Power Fx, fluxos integrados no Power Automate (Cloud/Desktop) e modelagem de dados relacionais avançada no Microsoft Dataverse. Experiência consistente na criação e consumo de APIs REST, conectores personalizados e governança de ambientes através de Center of Excellence (CoE). Vivência prática em modelagem SQL Server, SharePoint, Power BI para inteligência de dados, além de inovações aplicando Inteligência Artificial (AI Builder) e integrações de LLMs.'
  },
  experiences: [
    {
      company: 'Serasa Experian',
      position: 'Analista de Remuneração Variável Pleno (Power Platform / Dados)',
      startDate: 'Nov de 2025',
      endDate: 'Presente',
      description: '• Desenvolvimento e sustentação de soluções avançadas com Power Platform (Canvas e Model-driven Apps) para auditoria e controle de metas e remuneração variável corporativa, gerando interfaces em Power Fx integradas de forma nativa ao Dataverse.\n• Criação de fluxos complexos no Power Automate para processamento assíncrono de dados, automatizando aprovações e validações críticas de cálculo.\n• Manipulação e modelagem de dados relacionais complexos em bancos de dados utilizando queries SQL no ambiente Azure Databricks.\n• Desenvolvimento de painéis gerenciais em Power BI com cálculos complexos via DAX e integração direta com o Microsoft Dataverse e SQL Server.'
    },
    {
      company: 'Serasa Experian',
      position: 'Analista de Planejamento Operacional I (Especialista Power Platform)',
      startDate: 'Set de 2024',
      endDate: 'Nov de 2025',
      description: '• Atuação focada na arquitetura, desenvolvimento de ponta a ponta e governança de soluções corporativas baseadas em Canvas Apps e fluxos integrados no Power Automate (Cloud e Desktop).\n• Integração avançada via APIs REST e criação de conectores customizados com plataformas externas (Typeform, Zoom, Calendly), além de implementações experimentais de IA (AI Builder e APIs de LLMs).\n• Modelagem lógica de dados e relacionamento entre tabelas utilizando Dataverse e listas de SharePoint como backend escalável, reduzindo gargalos de consolidação em até 95%.'
    },
    {
      company: 'Serasa Experian',
      position: 'Assistente de Capacitação II (Desenvolvedor Power Platform)',
      startDate: 'Nov de 2022',
      endDate: 'Set de 2024',
      description: '• Desenvolvimento ágil e manutenção de aplicativos corporativos em Power Apps para controle interno de treinamentos e alocação de pessoal (headcount).\n• Criação de automações complexas em Power Automate conectadas a bases relacionais no SharePoint e Excel, eliminando processos manuais baseados em papel e reduzindo o tempo de consolidação das operações.'
    }
  ],
  education: [
    {
      institution: 'Cruzeiro Do Sul',
      degree: 'Tecnólogo',
      fieldOfStudy: 'Análise e Desenvolvimento de Sistemas',
      startDate: '2022',
      endDate: '2024'
    }
  ],
  projects: [
    {
      name: 'My Manager (Sistema de Gerenciamento de Treinamentos)',
      url: 'Serasa Experian',
      description: '• Solução desenvolvida para substituir controles físicos em papel por um aplicativo digital integrado em Power Apps.\n• Permite a atribuição de treinamentos, coleta digital de assinaturas, registro de horários das sessões, lista de presença automática e controle de liberações.\n• Projeto altamente bem-sucedido que rendeu prêmio de reconhecimento interno na organização.'
    },
    {
      name: 'App de Consolidação de Metas',
      url: 'Serasa Experian',
      description: '• Aplicativo desenvolvido para otimizar a rotina de diretores que antes perdiam horas consolidando arquivos Excel manualmente.\n• Reduziu o tempo do processo de horas por pessoa para apenas poucos minutos, fornecendo cálculos automatizados e dashboards rápidos.'
    },
    {
      name: 'Aplicativos Secundários e Integrações',
      url: 'Serasa Experian',
      description: '• Gamificação de Treinamentos: App para incentivar o engajamento e conclusão de treinamentos corporativos de forma interativa.\n• Gerenciador de Usuários e Headcount: Sistema para alocação de equipes, controle de headcount e acessos corporativos.\n• Auditoria em Tempo Real: App de auditoria integrado que consome APIs REST de sistemas parceiros.'
    }
  ],
  skills: [
    'Microsoft Power Platform',
    'Power Apps (Canvas & Model-driven)',
    'Power Automate (Cloud & Desktop / RPA)',
    'Dataverse (Modelagem Relacional)',
    'Power Fx',
    'Power BI (DAX / Medidas)',
    'APIs REST / Conectores Customizados',
    'Inteligência Artificial (AI Builder & LLMs)',
    'SharePoint',
    'Microsoft 365',
    'SQL Server',
    'Azure Databricks',
    'Governança (CoE) & ALM',
    'C# / .NET'
  ],
  languages: [
    'Português (Nativo)',
    'Inglês (Técnico / Leitura)'
  ]
};

const BLANK_RESUME = {
  language: 'pt-br',
  showPhoto: false,
  photo: '',
  personalInfo: {
    name: '',
    title: '',
    email: '',
    phone: '',
    website: '',
    location: '',
    summary: ''
  },
  experiences: [],
  education: [],
  projects: [],
  skills: [],
  languages: []
};

function App() {
  const [activeTab, setActiveTab] = useState('personal');
  const [resumeData, setResumeData] = useState(SAMPLE_RESUME);
  const [templateType, setTemplateType] = useState('ATS');
  const [loading, setLoading] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [langInput, setLangInput] = useState('');

  const i18n = TRANSLATIONS[resumeData.language || 'pt-br'] || TRANSLATIONS['pt-br'];

  // Helper to convert URL to base64
  const convertUrlToBase64 = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("Error converting image to base64", e);
      return '';
    }
  };

  useEffect(() => {
    // Load default profile photo as base64 on startup
    const loadDefaultPhoto = async () => {
      const base64 = await convertUrlToBase64('/profile.jpg');
      if (base64) {
        SAMPLE_RESUME.photo = base64;
        setResumeData(prev => {
          if (prev.photo === '/profile.jpg') {
            return { ...prev, photo: base64 };
          }
          return prev;
        });
      }
    };
    loadDefaultPhoto();
  }, []);

  // Handle personal info changes
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value
      }
    }));
  };

  // Helper for experiences
  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;
    setResumeData(prev => {
      const newExps = [...prev.experiences];
      newExps[index] = { ...newExps[index], [name]: value };
      return { ...prev, experiences: newExps };
    });
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experiences: [...prev.experiences, { company: '', position: '', startDate: '', endDate: '', description: '' }]
    }));
  };

  const removeExperience = (index) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index)
    }));
  };

  // Helper for education
  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;
    setResumeData(prev => {
      const newEdu = [...prev.education];
      newEdu[index] = { ...newEdu[index], [name]: value };
      return { ...prev, education: newEdu };
    });
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '' }]
    }));
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  // Helper for projects
  const handleProjectChange = (index, e) => {
    const { name, value } = e.target;
    setResumeData(prev => {
      const newProj = [...prev.projects];
      newProj[index] = { ...newProj[index], [name]: value };
      return { ...prev, projects: newProj };
    });
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, { name: '', url: '', description: '' }]
    }));
  };

  const removeProject = (index) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  // Skills handlers
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (skillInput.trim() && !resumeData.skills.includes(skillInput.trim())) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  // Languages handlers
  const handleAddLang = (e) => {
    e.preventDefault();
    if (langInput.trim() && !resumeData.languages.includes(langInput.trim())) {
      setResumeData(prev => ({
        ...prev,
        languages: [...prev.languages, langInput.trim()]
      }));
      setLangInput('');
    }
  };

  const handleRemoveLang = (lang) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang)
    }));
  };

  // Clear or load sample
  const clearAll = () => {
    if (window.confirm('Tem certeza que deseja limpar todo o formulário?')) {
      setResumeData(BLANK_RESUME);
    }
  };

  const loadSample = () => {
    setResumeData(SAMPLE_RESUME);
  };

  // Export PDF via backend
  const handleExportPDF = async () => {
    setLoading(true);
    try {
      const payload = {
        ...resumeData,
        templateType: templateType
      };

      const apiTarget = import.meta.env.DEV 
        ? 'http://localhost:8085/api/resume/generate' 
        : '/api/resume/generate';

      const response = await fetch(apiTarget, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Falha ao gerar o arquivo PDF.');
      }

      // Convert to blob and trigger download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `curriculo_${resumeData.personalInfo.name.toLowerCase().replace(/\s+/g, '_')}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (error) {
      console.error(error);
      alert('Erro ao exportar PDF. Certifique-se de que o backend Java está rodando na porta 8085.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <div className="loading-text">Gerando currículo em formato PDF...</div>
        </div>
      )}

      {/* Header */}
      <header className="app-header">
        <div className="logo">
          <div className="logo-icon">R</div>
          <span className="logo-text">ResumeBuilder</span>
        </div>
        <div className="header-actions">
          <div className="template-selector">
            <label htmlFor="select-template">Template:</label>
            <select 
              id="select-template"
              className="template-select" 
              value={templateType} 
              onChange={(e) => setTemplateType(e.target.value)}
            >
              <option value="ATS">ATS Otimizado</option>
              <option value="EUROPASS">Modelo Europass</option>
              <option value="MODERN">Moderno / Criativo</option>
              <option value="EXECUTIVE">Executivo / Clássico</option>
              <option value="MINIMALIST">Minimalista</option>
            </select>
          </div>
          <button className="btn btn-secondary" onClick={loadSample}>Carregar Exemplo</button>
          <button className="btn btn-secondary btn-danger" onClick={clearAll}>Limpar</button>
          <button 
            className="btn btn-primary" 
            onClick={handleExportPDF}
            disabled={!resumeData.personalInfo.name}
          >
            Exportar PDF
          </button>
        </div>
      </header>

      {/* Editor & Preview Split Panel */}
      <div className="workspace">
        
        {/* Left Form Panel */}
        <aside className="form-panel">
          <nav className="form-tabs">
            <button 
              className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              Info Pessoal
            </button>
            <button 
              className={`tab-btn ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Experiência
            </button>
            <button 
              className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              Educação
            </button>
            <button 
              className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveTab('projects')}
            >
              Projetos
            </button>
            <button 
              className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              Competências
            </button>
          </nav>

          <div className="form-content">
            
            {/* Personal Info Tab */}
            <div className={`form-section ${activeTab === 'personal' ? 'active' : ''}`}>
              <h2 className="form-title">Informações Pessoais</h2>
              
              {/* Photo Upload & Toggle Section */}
              <div className="form-group form-group-full photo-control-card" style={{
                background: 'rgba(30, 41, 59, 0.5)',
                border: '1px dashed #334155',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                flexWrap: 'wrap'
              }}>
                <div style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#1e293b', overflow: 'hidden', border: '2px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {resumeData.photo ? (
                    <img src={resumeData.photo} alt="Foto de perfil" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Sem Foto</span>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', marginBottom: '0.5rem', cursor: 'pointer', color: '#f1f5f9' }}>
                    <input 
                      type="checkbox" 
                      checked={resumeData.showPhoto} 
                      onChange={(e) => setResumeData(prev => ({ ...prev, showPhoto: e.target.checked }))}
                      style={{ width: '16px', height: '16px', accentColor: '#10b981', cursor: 'pointer' }}
                    />
                    Exibir foto no currículo
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <button 
                      type="button" 
                      onClick={() => document.getElementById('photo-upload-input').click()} 
                      className="btn-add"
                      style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', borderRadius: '4px', cursor: 'pointer', border: '1px solid #10b981', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}
                    >
                      Alterar Foto
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setResumeData(prev => ({ ...prev, photo: '' }))} 
                      style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid #ef4444', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Remover
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setResumeData(prev => ({ ...prev, photo: SAMPLE_RESUME.photo, showPhoto: true }))} 
                      style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', backgroundColor: 'transparent', border: '1px solid #475569', color: '#94a3b8', borderRadius: '4px', cursor: 'pointer', opacity: resumeData.photo === SAMPLE_RESUME.photo ? 0.5 : 1 }}
                      disabled={resumeData.photo === SAMPLE_RESUME.photo}
                    >
                      Restaurar Padrão
                    </button>
                    <input 
                      type="file" 
                      id="photo-upload-input" 
                      accept="image/*" 
                      style={{ display: 'none' }} 
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setResumeData(prev => ({ ...prev, photo: reader.result, showPhoto: true }));
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group form-group-full">
                  <label htmlFor="input-language">Idioma do Currículo</label>
                  <select 
                    id="input-language"
                    name="language" 
                    className="input-field" 
                    value={resumeData.language || 'pt-br'} 
                    onChange={(e) => setResumeData(prev => ({ ...prev, language: e.target.value }))}
                  >
                    <option value="pt-br">Português (Brasil)</option>
                    <option value="pt-pt">Português (Portugal)</option>
                    <option value="en">Inglês (English)</option>
                    <option value="es">Espanhol (España)</option>
                  </select>
                </div>
                <div className="form-group form-group-full">
                  <label htmlFor="input-name">Nome Completo</label>
                  <input 
                    type="text" 
                    id="input-name"
                    name="name" 
                    className="input-field" 
                    value={resumeData.personalInfo.name} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Ex: Alain Diniz"
                  />
                </div>
                <div className="form-group form-group-full">
                  <label htmlFor="input-title">Cargo / Título Profissional</label>
                  <input 
                    type="text" 
                    id="input-title"
                    name="title" 
                    className="input-field" 
                    value={resumeData.personalInfo.title} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Ex: Senior Software Engineer"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="input-email">E-mail</label>
                  <input 
                    type="email" 
                    id="input-email"
                    name="email" 
                    className="input-field" 
                    value={resumeData.personalInfo.email} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Ex: alain@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="input-phone">Telefone</label>
                  <input 
                    type="text" 
                    id="input-phone"
                    name="phone" 
                    className="input-field" 
                    value={resumeData.personalInfo.phone} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Ex: (11) 99999-9999"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="input-website">Website / Portfolio</label>
                  <input 
                    type="text" 
                    id="input-website"
                    name="website" 
                    className="input-field" 
                    value={resumeData.personalInfo.website} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Ex: github.com/username"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="input-location">Localização</label>
                  <input 
                    type="text" 
                    id="input-location"
                    name="location" 
                    className="input-field" 
                    value={resumeData.personalInfo.location} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Ex: São Paulo, SP"
                  />
                </div>
                <div className="form-group form-group-full">
                  <label htmlFor="input-summary">Resumo Profissional</label>
                  <textarea 
                    id="input-summary"
                    name="summary" 
                    className="input-field" 
                    value={resumeData.personalInfo.summary} 
                    onChange={handlePersonalInfoChange}
                    placeholder="Fale brevemente sobre sua carreira e conquistas..."
                  />
                </div>
              </div>
            </div>

            {/* Experience Tab */}
            <div className={`form-section ${activeTab === 'experience' ? 'active' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="form-title" style={{ margin: 0 }}>Experiência Profissional</h2>
                <button className="btn btn-secondary btn-small" onClick={addExperience}>+ Adicionar</button>
              </div>
              <div className="repeater-container">
                {resumeData.experiences.map((exp, index) => (
                  <div key={index} className="repeater-card">
                    <div className="repeater-card-header">
                      <span className="repeater-number">Experiência #{index + 1}</span>
                      <button className="btn btn-danger btn-small" onClick={() => removeExperience(index)}>Excluir</button>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`exp-company-${index}`}>Empresa</label>
                        <input 
                          type="text" 
                          id={`exp-company-${index}`}
                          name="company" 
                          className="input-field" 
                          value={exp.company} 
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Empresa"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`exp-pos-${index}`}>Cargo</label>
                        <input 
                          type="text" 
                          id={`exp-pos-${index}`}
                          name="position" 
                          className="input-field" 
                          value={exp.position} 
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Cargo"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`exp-start-${index}`}>Início</label>
                        <input 
                          type="text" 
                          id={`exp-start-${index}`}
                          name="startDate" 
                          className="input-field" 
                          value={exp.startDate} 
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Ex: Jan 2020"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`exp-end-${index}`}>Fim</label>
                        <input 
                          type="text" 
                          id={`exp-end-${index}`}
                          name="endDate" 
                          className="input-field" 
                          value={exp.endDate} 
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Ex: Presente"
                        />
                      </div>
                      <div className="form-group form-group-full">
                        <label htmlFor={`exp-desc-${index}`}>Descrição / Conquistas</label>
                        <textarea 
                          id={`exp-desc-${index}`}
                          name="description" 
                          className="input-field" 
                          value={exp.description} 
                          onChange={(e) => handleExperienceChange(index, e)}
                          placeholder="Dica: use bullet points (•) para melhor legibilidade"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Tab */}
            <div className={`form-section ${activeTab === 'education' ? 'active' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="form-title" style={{ margin: 0 }}>Formação Acadêmica</h2>
                <button className="btn btn-secondary btn-small" onClick={addEducation}>+ Adicionar</button>
              </div>
              <div className="repeater-container">
                {resumeData.education.map((edu, index) => (
                  <div key={index} className="repeater-card">
                    <div className="repeater-card-header">
                      <span className="repeater-number">Educação #{index + 1}</span>
                      <button className="btn btn-danger btn-small" onClick={() => removeEducation(index)}>Excluir</button>
                    </div>
                    <div className="form-grid">
                      <div className="form-group form-group-full">
                        <label htmlFor={`edu-inst-${index}`}>Instituição</label>
                        <input 
                          type="text" 
                          id={`edu-inst-${index}`}
                          name="institution" 
                          className="input-field" 
                          value={edu.institution} 
                          onChange={(e) => handleEducationChange(index, e)}
                          placeholder="Instituição"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`edu-degree-${index}`}>Grau / Diploma</label>
                        <input 
                          type="text" 
                          id={`edu-degree-${index}`}
                          name="degree" 
                          className="input-field" 
                          value={edu.degree} 
                          onChange={(e) => handleEducationChange(index, e)}
                          placeholder="Ex: Bacharelado, Tecnólogo"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`edu-field-${index}`}>Curso / Área</label>
                        <input 
                          type="text" 
                          id={`edu-field-${index}`}
                          name="fieldOfStudy" 
                          className="input-field" 
                          value={edu.fieldOfStudy} 
                          onChange={(e) => handleEducationChange(index, e)}
                          placeholder="Ex: Ciência da Computação"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`edu-start-${index}`}>Início</label>
                        <input 
                          type="text" 
                          id={`edu-start-${index}`}
                          name="startDate" 
                          className="input-field" 
                          value={edu.startDate} 
                          onChange={(e) => handleEducationChange(index, e)}
                          placeholder="Ano"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`edu-end-${index}`}>Fim (ou previsão)</label>
                        <input 
                          type="text" 
                          id={`edu-end-${index}`}
                          name="endDate" 
                          className="input-field" 
                          value={edu.endDate} 
                          onChange={(e) => handleEducationChange(index, e)}
                          placeholder="Ano"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Tab */}
            <div className={`form-section ${activeTab === 'projects' ? 'active' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="form-title" style={{ margin: 0 }}>Projetos</h2>
                <button className="btn btn-secondary btn-small" onClick={addProject}>+ Adicionar</button>
              </div>
              <div className="repeater-container">
                {resumeData.projects.map((proj, index) => (
                  <div key={index} className="repeater-card">
                    <div className="repeater-card-header">
                      <span className="repeater-number">Projeto #{index + 1}</span>
                      <button className="btn btn-danger btn-small" onClick={() => removeProject(index)}>Excluir</button>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label htmlFor={`proj-name-${index}`}>Nome do Projeto</label>
                        <input 
                          type="text" 
                          id={`proj-name-${index}`}
                          name="name" 
                          className="input-field" 
                          value={proj.name} 
                          onChange={(e) => handleProjectChange(index, e)}
                          placeholder="Nome"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor={`proj-url-${index}`}>Link (GitHub / Demo)</label>
                        <input 
                          type="text" 
                          id={`proj-url-${index}`}
                          name="url" 
                          className="input-field" 
                          value={proj.url} 
                          onChange={(e) => handleProjectChange(index, e)}
                          placeholder="Link"
                        />
                      </div>
                      <div className="form-group form-group-full">
                        <label htmlFor={`proj-desc-${index}`}>Descrição</label>
                        <textarea 
                          id={`proj-desc-${index}`}
                          name="description" 
                          className="input-field" 
                          value={proj.description} 
                          onChange={(e) => handleProjectChange(index, e)}
                          placeholder="Descreva o que o projeto faz e tecnologias usadas"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Languages Tab */}
            <div className={`form-section ${activeTab === 'skills' ? 'active' : ''}`}>
              <h2 className="form-title">Competências e Idiomas</h2>
              
              <div className="tag-input-container" style={{ marginBottom: '2.5rem' }}>
                <label htmlFor="input-new-skill" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Competências / Tecnologias</label>
                <form onSubmit={handleAddSkill} className="tag-input-row">
                  <input 
                    type="text" 
                    id="input-new-skill"
                    className="input-field"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Ex: Spring Boot, React, Docker..."
                  />
                  <button type="submit" className="btn btn-secondary">Adicionar</button>
                </form>
                <div className="tag-list">
                  {resumeData.skills.map((skill, index) => (
                    <span key={index} className="tag-pill">
                      {skill}
                      <span className="tag-remove" onClick={() => handleRemoveSkill(skill)}>&times;</span>
                    </span>
                  ))}
                  {resumeData.skills.length === 0 && <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nenhuma competência adicionada.</span>}
                </div>
              </div>

              <div className="tag-input-container">
                <label htmlFor="input-new-lang" style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Idiomas</label>
                <form onSubmit={handleAddLang} className="tag-input-row">
                  <input 
                    type="text" 
                    id="input-new-lang"
                    className="input-field"
                    value={langInput}
                    onChange={(e) => setLangInput(e.target.value)}
                    placeholder="Ex: Inglês (Fluente)..."
                  />
                  <button type="submit" className="btn btn-secondary">Adicionar</button>
                </form>
                <div className="tag-list">
                  {resumeData.languages.map((lang, index) => (
                    <span key={index} className="tag-pill">
                      {lang}
                      <span className="tag-remove" onClick={() => handleRemoveLang(lang)}>&times;</span>
                    </span>
                  ))}
                  {resumeData.languages.length === 0 && <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Nenhum idioma adicionado.</span>}
                </div>
              </div>
            </div>

          </div>
        </aside>

        {/* Right Live Preview Panel */}
        <main className="preview-panel">
          <div className="preview-header">
            <span className="preview-title">Visualização em Tempo Real</span>
            <span style={{ fontSize: '0.85rem' }}>Visualização padrão A4</span>
          </div>

          <div className={`resume-paper theme-${templateType.toLowerCase()}`}>
            
            {/* ==========================================
                TEMPLATE: ATS OPTIMIZED (ATS)
                ========================================== */}
            {templateType === 'ATS' && (
              <>
                {resumeData.showPhoto && resumeData.photo && (
                  <img 
                    src={resumeData.photo} 
                    alt="Foto de perfil" 
                    style={{ float: 'right', width: '70px', height: '70px', borderRadius: '50%', marginLeft: '20px', border: '1px solid #cccccc', objectFit: 'cover' }} 
                  />
                )}
                <div className="ats-name">{resumeData.personalInfo.name || 'Seu Nome'}</div>
                <div className="ats-title">{resumeData.personalInfo.title || 'Seu Cargo'}</div>
                <div className="ats-contact">
                  {resumeData.personalInfo.email && <span style={{ marginRight: '10px' }}>{resumeData.personalInfo.email}</span>}
                  {resumeData.personalInfo.phone && <span style={{ marginRight: '10px' }}>| {resumeData.personalInfo.phone}</span>}
                  {resumeData.personalInfo.location && <span style={{ marginRight: '10px' }}>| {resumeData.personalInfo.location}</span>}
                  {resumeData.personalInfo.website && <span>| {resumeData.personalInfo.website}</span>}
                </div>

                {resumeData.personalInfo.summary && (
                  <div className="ats-section">
                    <div className="ats-section-title">{i18n.summary_ats}</div>
                    <div className="ats-desc">{resumeData.personalInfo.summary}</div>
                  </div>
                )}

                {resumeData.experiences.length > 0 && (
                  <div className="ats-section">
                    <div className="ats-section-title">{i18n.experience_ats}</div>
                    {resumeData.experiences.map((exp, index) => (
                      <div key={index} className="ats-item">
                        <div className="ats-item-header">
                          <span>{exp.position} - {exp.company}</span>
                          <span>{exp.startDate} - {exp.endDate || i18n.present}</span>
                        </div>
                        {exp.description && <div className="ats-desc">{exp.description}</div>}
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.education.length > 0 && (
                  <div className="ats-section">
                    <div className="ats-section-title">{i18n.education_ats}</div>
                    {resumeData.education.map((edu, index) => (
                      <div key={index} className="ats-item">
                        <div className="ats-item-header">
                          <span>{edu.institution}</span>
                          <span>{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <div className="ats-item-subtitle">{edu.degree} {i18n.in_connector} {edu.fieldOfStudy}</div>
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.projects.length > 0 && (
                  <div className="ats-section">
                    <div className="ats-section-title">{i18n.projects_ats}</div>
                    {resumeData.projects.map((proj, index) => (
                      <div key={index} className="ats-item">
                        <div className="ats-item-header">
                          <span>{proj.name}</span>
                          {proj.url && <span>{proj.url}</span>}
                        </div>
                        {proj.description && <div className="ats-desc">{proj.description}</div>}
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.skills.length > 0 && (
                  <div className="ats-section">
                    <div className="ats-section-title">{i18n.skills_ats}</div>
                    <div style={{ fontSize: '0.9rem' }}>{resumeData.skills.join(', ')}</div>
                  </div>
                )}

                {resumeData.languages.length > 0 && (
                  <div className="ats-section">
                    <div className="ats-section-title">{i18n.languages_ats}</div>
                    <div style={{ fontSize: '0.9rem' }}>{resumeData.languages.join(', ')}</div>
                  </div>
                )}
              </>
            )}

            {/* ==========================================
                TEMPLATE: EUROPASS
                ========================================== */}
            {templateType === 'EUROPASS' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
                
                {/* Header Row */}
                <div className="ep-grid">
                  <div className="ep-left" style={{ fontSize: '10px' }}>Curriculum Vitae</div>
                  <div className="ep-right">
                    {resumeData.showPhoto && resumeData.photo && (
                      <img 
                        src={resumeData.photo} 
                        alt="Foto de perfil" 
                        style={{ float: 'right', width: '100px', height: '110px', borderRadius: '4px', border: '1px solid #d2d7db', marginLeft: '20px', objectFit: 'cover' }} 
                      />
                    )}
                    <div className="ep-name">{resumeData.personalInfo.name || 'Seu Nome'}</div>
                    <div className="ep-title">{resumeData.personalInfo.title || 'Seu Cargo'}</div>
                    {resumeData.personalInfo.email && (
                      <div className="ep-contact-item">
                        <span className="ep-contact-lbl">{i18n.lbl_email}</span>{resumeData.personalInfo.email}
                      </div>
                    )}
                    {resumeData.personalInfo.phone && (
                      <div className="ep-contact-item">
                        <span className="ep-contact-lbl">{i18n.lbl_phone}</span>{resumeData.personalInfo.phone}
                      </div>
                    )}
                    {resumeData.personalInfo.location && (
                      <div className="ep-contact-item">
                        <span className="ep-contact-lbl">{i18n.lbl_location}</span>{resumeData.personalInfo.location}
                      </div>
                    )}
                    {resumeData.personalInfo.website && (
                      <div className="ep-contact-item">
                        <span className="ep-contact-lbl">Website: </span>{resumeData.personalInfo.website}
                      </div>
                    )}
                  </div>
                </div>

                {/* Profile Summary */}
                {resumeData.personalInfo.summary && (
                  <div className="ep-grid">
                    <div className="ep-left">{i18n.summary_europass}</div>
                    <div className="ep-right">
                      <div className="ep-item-desc" style={{ marginTop: 0 }}>{resumeData.personalInfo.summary}</div>
                    </div>
                  </div>
                )}

                {/* Experience */}
                {resumeData.experiences.length > 0 && (
                  <div className="ep-grid">
                    <div className="ep-left">{i18n.experience_europass}</div>
                    <div className="ep-right">
                      {resumeData.experiences.map((exp, index) => (
                        <div key={index} className="ep-item">
                          <div className="ep-item-title">{exp.position}</div>
                          <div className="ep-item-sub">{exp.company}</div>
                          <div className="ep-item-date">{exp.startDate} - {exp.endDate || i18n.present}</div>
                          {exp.description && <p className="ep-item-desc">{exp.description}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {resumeData.education.length > 0 && (
                  <div className="ep-grid">
                    <div className="ep-left">{i18n.education_europass}</div>
                    <div className="ep-right">
                      {resumeData.education.map((edu, index) => (
                        <div key={index} className="ep-item">
                          <div className="ep-item-title">{edu.degree} {i18n.in_connector} {edu.fieldOfStudy}</div>
                          <div className="ep-item-sub">{edu.institution}</div>
                          <div className="ep-item-date">{edu.startDate} - {edu.endDate}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {resumeData.projects.length > 0 && (
                  <div className="ep-grid">
                    <div className="ep-left">{i18n.projects_europass}</div>
                    <div className="ep-right">
                      {resumeData.projects.map((proj, index) => (
                        <div key={index} className="ep-item">
                          <div className="ep-item-title">{proj.name}</div>
                          {proj.url && <div className="ep-item-sub">{proj.url}</div>}
                          {proj.description && <p className="ep-item-desc">{proj.description}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {resumeData.skills.length > 0 && (
                  <div className="ep-grid">
                    <div className="ep-left">{i18n.skills_europass}</div>
                    <div className="ep-right">
                      <div className="ep-tags">
                        {resumeData.skills.map((skill, index) => (
                          <span key={index} className="ep-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Languages */}
                {resumeData.languages.length > 0 && (
                  <div className="ep-grid">
                    <div className="ep-left">{i18n.languages_europass}</div>
                    <div className="ep-right">
                      <div className="ep-tags">
                        {resumeData.languages.map((lang, index) => (
                          <span key={index} className="ep-tag">{lang}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ==========================================
                TEMPLATE: MODERN / CREATIVE (MODERN)
                ========================================== */}
            {templateType === 'MODERN' && (
              <>
                {/* Left Sidebar */}
                <div className="mod-sidebar">
                  {resumeData.showPhoto && resumeData.photo && (
                    <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                      <img 
                        src={resumeData.photo} 
                        alt="Foto de perfil" 
                        style={{ width: '100px', height: '100px', borderRadius: '50%', border: '3px solid #10b981', objectFit: 'cover' }} 
                      />
                    </div>
                  )}
                  <div className="mod-side-title">{i18n.contact_modern}</div>
                  {resumeData.personalInfo.email && (
                    <div className="mod-contact-item">
                      <span className="mod-contact-lbl">{i18n.lbl_email.replace(': ', '') || 'Email'}</span>
                      {resumeData.personalInfo.email}
                    </div>
                  )}
                  {resumeData.personalInfo.phone && (
                    <div className="mod-contact-item">
                      <span className="mod-contact-lbl">{i18n.lbl_phone.replace(': ', '') || 'Telefone'}</span>
                      {resumeData.personalInfo.phone}
                    </div>
                  )}
                  {resumeData.personalInfo.location && (
                    <div className="mod-contact-item">
                      <span className="mod-contact-lbl">{i18n.lbl_location.replace(': ', '') || 'Localização'}</span>
                      {resumeData.personalInfo.location}
                    </div>
                  )}
                  {resumeData.personalInfo.website && (
                    <div className="mod-contact-item">
                      <span className="mod-contact-lbl">Website</span>
                      {resumeData.personalInfo.website}
                    </div>
                  )}

                  {resumeData.skills.length > 0 && (
                    <>
                      <div className="mod-side-title">{i18n.skills_modern}</div>
                      <div className="mod-tags">
                        {resumeData.skills.map((skill, index) => (
                          <span key={index} className="mod-tag">{skill}</span>
                        ))}
                      </div>
                    </>
                  )}

                  {resumeData.languages.length > 0 && (
                    <>
                      <div className="mod-side-title">{i18n.languages_modern}</div>
                      <div className="mod-tags">
                        {resumeData.languages.map((lang, index) => (
                          <span key={index} className="mod-tag">{lang}</span>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Right Main Body */}
                <div className="mod-main">
                  <div className="mod-name">{resumeData.personalInfo.name || 'Seu Nome'}</div>
                  <div className="mod-title">{resumeData.personalInfo.title || 'Seu Cargo'}</div>

                  {resumeData.personalInfo.summary && (
                    <div className="mod-section">
                      <div className="mod-section-title">{i18n.summary_modern}</div>
                      <p className="res-summary" style={{ fontSize: '0.85rem', color: '#475569' }}>{resumeData.personalInfo.summary}</p>
                    </div>
                  )}

                  {resumeData.experiences.length > 0 && (
                    <div className="mod-section">
                      <div className="mod-section-title">{i18n.experience_modern}</div>
                      {resumeData.experiences.map((exp, index) => (
                        <div key={index} className="mod-item">
                          <div className="mod-item-hdr">
                            <span>{exp.position} {i18n.at_connector} {exp.company}</span>
                            <span className="mod-item-date">{exp.startDate} - {exp.endDate || i18n.present}</span>
                          </div>
                          <div className="mod-item-sub">{exp.company}</div>
                          {exp.description && <p className="mod-desc">{exp.description}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {resumeData.education.length > 0 && (
                    <div className="mod-section">
                      <div className="mod-section-title">{i18n.education_modern}</div>
                      {resumeData.education.map((edu, index) => (
                        <div key={index} className="mod-item">
                          <div className="mod-item-hdr">
                            <span>{edu.degree} {i18n.in_connector} {edu.fieldOfStudy}</span>
                            <span className="mod-item-date">{edu.startDate} - {edu.endDate}</span>
                          </div>
                          <div className="mod-item-sub">{edu.institution}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {resumeData.projects.length > 0 && (
                    <div className="mod-section">
                      <div className="mod-section-title">{i18n.projects_modern}</div>
                      {resumeData.projects.map((proj, index) => (
                        <div key={index} className="mod-item">
                          <div className="mod-item-hdr">
                            <span>{proj.name}</span>
                            {proj.url && <span className="mod-item-date">{proj.url}</span>}
                          </div>
                          {proj.description && <p className="mod-desc">{proj.description}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ==========================================
                TEMPLATE: EXECUTIVE / CLASSIC
                ========================================== */}
            {templateType === 'EXECUTIVE' && (
              <>
                <div className="exe-hdr">
                  {resumeData.showPhoto && resumeData.photo && (
                    <div style={{ marginBottom: '15px', textAlign: 'center' }}>
                      <img 
                        src={resumeData.photo} 
                        alt="Foto de perfil" 
                        style={{ width: '80px', height: '80px', borderRadius: '4px', border: '1px solid #0f2d59', padding: '2px', objectFit: 'cover' }} 
                      />
                    </div>
                  )}
                  <div className="exe-name">{resumeData.personalInfo.name || 'Seu Nome'}</div>
                  <div className="exe-title">{resumeData.personalInfo.title || 'Seu Cargo'}</div>
                  <div className="exe-contact">
                    {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                    {resumeData.personalInfo.phone && <span>• {resumeData.personalInfo.phone}</span>}
                    {resumeData.personalInfo.location && <span>• {resumeData.personalInfo.location}</span>}
                    {resumeData.personalInfo.website && <span>• {resumeData.personalInfo.website}</span>}
                  </div>
                </div>

                {resumeData.personalInfo.summary && (
                  <div className="exe-section">
                    <div className="exe-section-title">{i18n.summary_executive}</div>
                    <p className="exe-desc" style={{ marginTop: 0 }}>{resumeData.personalInfo.summary}</p>
                  </div>
                )}

                {resumeData.experiences.length > 0 && (
                  <div className="exe-section">
                    <div className="exe-section-title">{i18n.experience_executive}</div>
                    {resumeData.experiences.map((exp, index) => (
                      <div key={index} className="exe-item">
                        <div className="exe-item-hdr">
                          <span>{exp.position}</span>
                          <span className="exe-item-date">{exp.startDate} - {exp.endDate || i18n.present}</span>
                        </div>
                        <div className="exe-item-sub">{exp.company}</div>
                        {exp.description && <p className="exe-desc">{exp.description}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.education.length > 0 && (
                  <div className="exe-section">
                    <div className="exe-section-title">{i18n.education_executive}</div>
                    {resumeData.education.map((edu, index) => (
                      <div key={index} className="exe-item">
                        <div className="exe-item-hdr">
                          <span>{edu.degree} {i18n.in_connector} {edu.fieldOfStudy}</span>
                          <span className="exe-item-date">{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <div className="exe-item-sub">{edu.institution}</div>
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.projects.length > 0 && (
                  <div className="exe-section">
                    <div className="exe-section-title">{i18n.projects_executive}</div>
                    {resumeData.projects.map((proj, index) => (
                      <div key={index} className="exe-item">
                        <div className="exe-item-hdr">
                          <span>{proj.name}</span>
                          {proj.url && <span className="exe-item-date">{proj.url}</span>}
                        </div>
                        {proj.description && <p className="exe-desc">{proj.description}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.skills.length > 0 && (
                  <div className="exe-section">
                    <div className="exe-section-title">{i18n.skills_executive}</div>
                    <div className="exe-inline-list">{resumeData.skills.join('  |  ')}</div>
                  </div>
                )}

                {resumeData.languages.length > 0 && (
                  <div className="exe-section">
                    <div className="exe-section-title">{i18n.languages_executive}</div>
                    <div className="exe-inline-list">{resumeData.languages.join('  |  ')}</div>
                  </div>
                )}
              </>
            )}

            {/* ==========================================
                TEMPLATE: MINIMALIST
                ========================================== */}
            {templateType === 'MINIMALIST' && (
              <>
                {resumeData.showPhoto && resumeData.photo && (
                  <img 
                    src={resumeData.photo} 
                    alt="Foto de perfil" 
                    style={{ float: 'right', width: '70px', height: '70px', borderRadius: '50%', border: '1px solid #eeeeee', marginLeft: '20px', objectFit: 'cover' }} 
                  />
                )}
                <div className="min-name">{resumeData.personalInfo.name || 'Seu Nome'}</div>
                <div className="min-title">{resumeData.personalInfo.title || 'Seu Cargo'}</div>
                <div className="min-contact">
                  {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                  {resumeData.personalInfo.phone && <span>{resumeData.personalInfo.phone}</span>}
                  {resumeData.personalInfo.location && <span>{resumeData.personalInfo.location}</span>}
                  {resumeData.personalInfo.website && <span>{resumeData.personalInfo.website}</span>}
                </div>

                {resumeData.personalInfo.summary && (
                  <div className="min-section">
                    <div className="min-section-title">{i18n.summary_minimalist}</div>
                    <p className="min-desc" style={{ marginTop: 0 }}>{resumeData.personalInfo.summary}</p>
                  </div>
                )}

                {resumeData.experiences.length > 0 && (
                  <div className="min-section">
                    <div className="min-section-title">{i18n.experience_minimalist}</div>
                    {resumeData.experiences.map((exp, index) => (
                      <div key={index} className="min-item">
                        <div className="min-item-hdr">
                          <span>{exp.position}</span>
                          <span className="min-item-date">{exp.startDate} - {exp.endDate || i18n.present}</span>
                        </div>
                        <div className="min-item-sub">{exp.company}</div>
                        {exp.description && <p className="min-desc">{exp.description}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.education.length > 0 && (
                  <div className="min-section">
                    <div className="min-section-title">{i18n.education_minimalist}</div>
                    {resumeData.education.map((edu, index) => (
                      <div key={index} className="min-item">
                        <div className="min-item-hdr">
                          <span>{edu.degree} {i18n.in_connector} {edu.fieldOfStudy}</span>
                          <span className="min-item-date">{edu.startDate} - {edu.endDate}</span>
                        </div>
                        <div className="min-item-sub">{edu.institution}</div>
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.projects.length > 0 && (
                  <div className="min-section">
                    <div className="min-section-title">{i18n.projects_minimalist}</div>
                    {resumeData.projects.map((proj, index) => (
                      <div key={index} className="min-item">
                        <div className="min-item-hdr">
                          <span>{proj.name}</span>
                          {proj.url && <span className="min-item-date">{proj.url}</span>}
                        </div>
                        {proj.description && <p className="min-desc">{proj.description}</p>}
                      </div>
                    ))}
                  </div>
                )}

                {resumeData.skills.length > 0 && (
                  <div className="min-section">
                    <div className="min-section-title">{i18n.skills_minimalist}</div>
                    <div className="min-tags">
                      {resumeData.skills.map((skill, index) => (
                        <span key={index} className="min-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {resumeData.languages.length > 0 && (
                  <div className="min-section">
                    <div className="min-section-title">{i18n.languages_minimalist}</div>
                    <div className="min-tags">
                      {resumeData.languages.map((lang, index) => (
                        <span key={index} className="min-tag">{lang}</span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

          </div>
        </main>

      </div>
    </div>
  );
}

export default App;
