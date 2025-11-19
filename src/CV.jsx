import { useState, useEffect, useRef } from 'react';
import { Edit2, Save, Briefcase, GraduationCap, Award, Mail, Phone, MapPin, Download, Minimize2, Maximize2, X } from 'lucide-react';
import './CV.css';

export default function CVEditable() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMaximized, setIsMaximized] = useState(true);
  const cvRef = useRef();
  
  const [profile, setProfile] = useState({
    nombre: 'Tu Nombre',
    titulo: 'Tu Profesión',
    email: 'tu.email@ejemplo.com',
    telefono: '+593 99 999 9999',
    ubicacion: 'Tu Ciudad, Ecuador',
    sobreMi: 'Describe tu experiencia profesional y tus objetivos aquí.',
    experiencia: [
      {
        cargo: 'Tu Cargo',
        empresa: 'Nombre de la Empresa',
        periodo: '2020 - Presente',
        descripcion: 'Descripción de tus responsabilidades y logros'
      }
    ],
    educacion: [
      {
        titulo: 'Tu Título',
        institucion: 'Nombre de la Institución',
        periodo: '2015 - 2019'
      }
    ],
    habilidades: ['Habilidad 1', 'Habilidad 2', 'Habilidad 3']
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    try {
      const saved = localStorage.getItem('cv-profile');
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    } catch (error) {
      console.log('Usando perfil por defecto');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    try {
      localStorage.setItem('cv-profile', JSON.stringify(profile));
      setIsEditing(false);
      alert('✓ Perfil guardado exitosamente');
    } catch (error) {
      alert('Error al guardar. Intenta de nuevo.');
    }
  };

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const handleArrayChange = (array, index, field, value) => {
    const newArray = [...profile[array]];
    newArray[index] = { ...newArray[index], [field]: value };
    setProfile({ ...profile, [array]: newArray });
  };

  const addExperiencia = () => {
    setProfile({
      ...profile,
      experiencia: [...profile.experiencia, { cargo: '', empresa: '', periodo: '', descripcion: '' }]
    });
  };

  const removeExperiencia = (index) => {
    const newExp = profile.experiencia.filter((_, i) => i !== index);
    setProfile({ ...profile, experiencia: newExp });
  };

  const addEducacion = () => {
    setProfile({
      ...profile,
      educacion: [...profile.educacion, { titulo: '', institucion: '', periodo: '' }]
    });
  };

  const removeEducacion = (index) => {
    const newEdu = profile.educacion.filter((_, i) => i !== index);
    setProfile({ ...profile, educacion: newEdu });
  };

  const handleHabilidadesChange = (value) => {
    const habilidades = value.split(',').map(h => h.trim()).filter(h => h);
    setProfile({ ...profile, habilidades });
  };

  const exportToPDF = () => {
    const wasEditing = isEditing;
    if (wasEditing) {
      setIsEditing(false);
    }
    
    setTimeout(() => {
      window.print();
      if (wasEditing) {
        setTimeout(() => setIsEditing(true), 100);
      }
    }, 100);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-box">
          <div className="loading-text">Cargando perfil...</div>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-background">
      <div ref={cvRef} className={`xp-window ${isMaximized ? 'maximized' : 'normal'}`}>
        {/* Barra de título */}
        <div className="xp-titlebar no-print">
          <div className="titlebar-left">
            <div className="window-icon"></div>
            <span className="window-title">Mi Hoja de Vida - Microsoft Windows XP</span>
          </div>
          <div className="titlebar-buttons">
            <button className="titlebar-button minimize-btn">
              <Minimize2 size={12} />
            </button>
            <button 
              onClick={() => setIsMaximized(!isMaximized)}
              className="titlebar-button maximize-btn"
            >
              <Maximize2 size={12} />
            </button>
            <button className="titlebar-button close-btn">
              <X size={12} />
            </button>
          </div>
        </div>

        {/* Barra de menú */}
        <div className="menu-bar no-print">
          <span className="menu-item">Archivo</span>
          <span className="menu-item">Editar</span>
          <span className="menu-item">Ver</span>
          <span className="menu-item">Ayuda</span>
        </div>

        {/* Barra de herramientas */}
        <div className="toolbar no-print">
          <button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="xp-button"
          >
            {isEditing ? <><Save size={14} /> Guardar</> : <><Edit2 size={14} /> Editar</>}
          </button>
          <button onClick={exportToPDF} className="xp-button">
            <Download size={14} /> Exportar PDF
          </button>
        </div>

        {/* Contenido principal */}
        <div className="xp-content">
          {/* Header */}
          <div className="xp-panel header-panel">
            <div className="header-container">
              <div className="avatar">
                <div className="avatar-text">
                  {profile.nombre.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <div className="header-info">
                {isEditing ? (
                  <div className="edit-section">
                    <input
                      type="text"
                      value={profile.nombre}
                      onChange={(e) => handleChange('nombre', e.target.value)}
                      className="xp-input input-large"
                      placeholder="Nombre completo"
                    />
                    <input
                      type="text"
                      value={profile.titulo}
                      onChange={(e) => handleChange('titulo', e.target.value)}
                      className="xp-input"
                      placeholder="Título profesional"
                    />
                  </div>
                ) : (
                  <>
                    <h1 className="name-title">{profile.nombre}</h1>
                    <p className="job-title">{profile.titulo}</p>
                  </>
                )}
                
                <div className="contact-info">
                  {isEditing ? (
                    <>
                      <div className="contact-item">
                        <Mail size={14} />
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="xp-input input-small"
                          placeholder="Email"
                        />
                      </div>
                      <div className="contact-item">
                        <Phone size={14} />
                        <input
                          type="tel"
                          value={profile.telefono}
                          onChange={(e) => handleChange('telefono', e.target.value)}
                          className="xp-input input-small"
                          placeholder="Teléfono"
                        />
                      </div>
                      <div className="contact-item">
                        <MapPin size={14} />
                        <input
                          type="text"
                          value={profile.ubicacion}
                          onChange={(e) => handleChange('ubicacion', e.target.value)}
                          className="xp-input input-small"
                          placeholder="Ubicación"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="contact-item">
                        <Mail size={14} className="icon-blue" />
                        <span>{profile.email}</span>
                      </div>
                      <div className="contact-item">
                        <Phone size={14} className="icon-blue" />
                        <span>{profile.telefono}</span>
                      </div>
                      <div className="contact-item">
                        <MapPin size={14} className="icon-blue" />
                        <span>{profile.ubicacion}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sobre Mí */}
          <div className="xp-panel">
            <div className="section-header">
              <div className="section-icon yellow">i</div>
              <h2 className="section-title">Sobre Mí</h2>
            </div>
            {isEditing ? (
              <textarea
                value={profile.sobreMi}
                onChange={(e) => handleChange('sobreMi', e.target.value)}
                className="xp-input"
                rows="3"
                placeholder="Descripción profesional"
              />
            ) : (
              <p className="section-text">{profile.sobreMi}</p>
            )}
          </div>

          {/* Experiencia */}
          <div className="xp-panel">
            <div className="section-header">
              <Briefcase size={20} className="icon-green" />
              <h2 className="section-title">Experiencia Laboral</h2>
            </div>
            {profile.experiencia.map((exp, index) => (
              <div key={index} className="experience-item">
                {isEditing ? (
                  <div className="edit-box blue-box">
                    <input
                      type="text"
                      value={exp.cargo}
                      onChange={(e) => handleArrayChange('experiencia', index, 'cargo', e.target.value)}
                      className="xp-input"
                      placeholder="Cargo"
                    />
                    <input
                      type="text"
                      value={exp.empresa}
                      onChange={(e) => handleArrayChange('experiencia', index, 'empresa', e.target.value)}
                      className="xp-input"
                      placeholder="Empresa"
                    />
                    <input
                      type="text"
                      value={exp.periodo}
                      onChange={(e) => handleArrayChange('experiencia', index, 'periodo', e.target.value)}
                      className="xp-input"
                      placeholder="Periodo"
                    />
                    <textarea
                      value={exp.descripcion}
                      onChange={(e) => handleArrayChange('experiencia', index, 'descripcion', e.target.value)}
                      className="xp-input"
                      rows="2"
                      placeholder="Descripción"
                    />
                    <button
                      onClick={() => removeExperiencia(index)}
                      className="xp-button delete-btn"
                    >
                      Eliminar
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="job-position">{exp.cargo}</h3>
                    <p className="company-name">{exp.empresa}</p>
                    <p className="period">{exp.periodo}</p>
                    <p className="description">{exp.descripcion}</p>
                  </>
                )}
              </div>
            ))}
            {isEditing && (
              <button onClick={addExperiencia} className="xp-button add-btn">
                + Agregar Experiencia
              </button>
            )}
          </div>

          {/* Educación */}
          <div className="xp-panel">
            <div className="section-header">
              <GraduationCap size={20} className="icon-red" />
              <h2 className="section-title">Educación</h2>
            </div>
            {profile.educacion.map((edu, index) => (
              <div key={index} className="education-item">
                {isEditing ? (
                  <div className="edit-box orange-box">
                    <input
                      type="text"
                      value={edu.titulo}
                      onChange={(e) => handleArrayChange('educacion', index, 'titulo', e.target.value)}
                      className="xp-input"
                      placeholder="Título"
                    />
                    <input
                      type="text"
                      value={edu.institucion}
                      onChange={(e) => handleArrayChange('educacion', index, 'institucion', e.target.value)}
                      className="xp-input"
                      placeholder="Institución"
                    />
                    <input
                      type="text"
                      value={edu.periodo}
                      onChange={(e) => handleArrayChange('educacion', index, 'periodo', e.target.value)}
                      className="xp-input"
                      placeholder="Periodo"
                    />
                    <button
                      onClick={() => removeEducacion(index)}
                      className="xp-button delete-btn"
                    >
                      Eliminar
                    </button>
                  </div>
                  ) : (
                  <>
                    <h3 className="degree">{edu.titulo}</h3>
                    <p className="institution">{edu.institucion}</p>
                    <p className="period">{edu.periodo}</p>
                  </>
                )}
              </div>
            ))}
            {isEditing && (
              <button onClick={addEducacion} className="xp-button add-btn">
                + Agregar Educación
              </button>
            )}
          </div>

          {/* Habilidades */}
          <div className="xp-panel">
            <div className="section-header">
              <Award size={20} className="icon-yellow" />
              <h2 className="section-title">Habilidades</h2>
            </div>
            {isEditing ? (
              <input
                type="text"
                value={profile.habilidades.join(', ')}
                onChange={(e) => handleHabilidadesChange(e.target.value)}
                className="xp-input"
                placeholder="Separa las habilidades con comas"
              />
            ) : (
              <div className="skills-container">
                {profile.habilidades.map((habilidad, index) => (
                  <span
                    key={index}
                    className="skill-badge"
                    style={{
                      backgroundColor: ['#3B77BC', '#DE482B', '#81C046', '#FCCF03'][index % 4]
                    }}
                  >
                    {habilidad}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Barra de estado */}
        <div className="status-bar no-print">
          <div className="status-left">
            <div className="status-item bordered">Listo</div>
            <div className="status-item">
              {isEditing ? 'Modo Edición' : 'Modo Vista'}
            </div>
          </div>
          <div className="status-right">
            <div className="status-indicator"></div>
          </div>
        </div>
      </div>
    </div>
  );
}