"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Search,
  MapPin,
  Briefcase,
  Moon,
  Sun,
  Mail,
  ThumbsUp,
  X,
  ExternalLink,
  Award,
  Book,
  Globe2,
  Heart,
} from "lucide-react";
import profissionaisData from "@/data/profissionais.json";

interface Profissional {
  id: number;
  nome: string;
  foto: string;
  cargo: string;
  resumo: string;
  localizacao: string;
  area: string;
  habilidadesTecnicas: string[];
  softSkills: string[];
  experiencias: Array<{
    empresa: string;
    cargo: string;
    inicio: string;
    fim: string;
    descricao: string;
  }>;
  formacao: Array<{
    curso: string;
    instituicao: string;
    ano: string;
  }>;
  projetos: Array<{
    titulo: string;
    link: string;
    descricao: string;
  }>;
  certificacoes: string[];
  idiomas: Array<{
    idioma: string;
    nivel: string;
  }>;
  areaInteresses: string[];
}

export default function ProfissionaisPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterArea, setFilterArea] = useState("");
  const [filterCidade, setFilterCidade] = useState("");
  const [filterTecnologia, setFilterTecnologia] = useState("");
  const [selectedProfissional, setSelectedProfissional] =
    useState<Profissional | null>(null);
  const [recommendedIds, setRecommendedIds] = useState<Set<number>>(new Set());
  const [messageStatus, setMessageStatus] = useState<{
    id: number;
    sent: boolean;
  } | null>(null);

  const profissionais: Profissional[] = profissionaisData;

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const areas = useMemo(() => {
    const uniqueAreas = new Set(profissionais.map((p) => p.area));
    return Array.from(uniqueAreas).sort();
  }, [profissionais]);

  const cidades = useMemo(() => {
    const uniqueCidades = new Set(profissionais.map((p) => p.localizacao));
    return Array.from(uniqueCidades).sort();
  }, [profissionais]);

  const tecnologias = useMemo(() => {
    const allTechs = profissionais.flatMap((p) => p.habilidadesTecnicas);
    const uniqueTechs = new Set(allTechs);
    return Array.from(uniqueTechs).sort();
  }, [profissionais]);

  const filteredProfissionais = useMemo(() => {
    return profissionais.filter((prof) => {
      const matchesSearch =
        searchTerm === "" ||
        prof.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prof.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prof.resumo.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesArea = filterArea === "" || prof.area === filterArea;
      const matchesCidade =
        filterCidade === "" || prof.localizacao === filterCidade;
      const matchesTecnologia =
        filterTecnologia === "" ||
        prof.habilidadesTecnicas.includes(filterTecnologia);

      return matchesSearch && matchesArea && matchesCidade && matchesTecnologia;
    });
  }, [profissionais, searchTerm, filterArea, filterCidade, filterTecnologia]);

  const handleRecommend = (id: number) => {
    setRecommendedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleSendMessage = (id: number) => {
    setMessageStatus({ id, sent: true });
    setTimeout(() => setMessageStatus(null), 3000);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterArea("");
    setFilterCidade("");
    setFilterTecnologia("");
  };

  const hasActiveFilters =
    searchTerm || filterArea || filterCidade || filterTecnologia;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              TalentConnect
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground md:inline">
              {filteredProfissionais.length} profissionais
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              className="h-9 w-9"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </header>

      <section className="border-b border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground lg:text-5xl">
              Conecte-se com{" "}
              <span className="text-primary">talentos excepcionais</span>
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Uma rede profissional voltada ao futuro do trabalho. Descubra,
              colabore e cresça com profissionais de diversas áreas
              comprometidos com inovação, ética e sustentabilidade.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border/40 bg-background py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar por nome, cargo ou palavras-chave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-12 pl-10 pr-4"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Área
                </label>
                <select
                  value={filterArea}
                  onChange={(e) => setFilterArea(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Todas as áreas</option>
                  {areas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Localização
                </label>
                <select
                  value={filterCidade}
                  onChange={(e) => setFilterCidade(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Todas as cidades</option>
                  {cidades.map((cidade) => (
                    <option key={cidade} value={cidade}>
                      {cidade}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Tecnologia
                </label>
                <select
                  value={filterTecnologia}
                  onChange={(e) => setFilterTecnologia(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Todas as tecnologias</option>
                  {tecnologias.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Mostrando {filteredProfissionais.length} de{" "}
                  {profissionais.length} profissionais
                </p>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Limpar filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          {filteredProfissionais.length === 0 ? (
            <div className="py-20 text-center">
              <Users className="mx-auto mb-4 h-16 w-16 text-muted-foreground/50" />
              <h3 className="mb-2 text-xl font-semibold text-foreground">
                Nenhum profissional encontrado
              </h3>
              <p className="text-muted-foreground">
                Tente ajustar seus filtros de busca
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProfissionais.map((profissional) => (
                <Card
                  key={profissional.id}
                  className="group cursor-pointer overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg"
                  onClick={() => setSelectedProfissional(profissional)}
                >
                  <div className="p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <img
                        src={profissional.foto || "/placeholder.svg"}
                        alt={profissional.nome}
                        className="h-16 w-16 rounded-full object-cover ring-2 ring-border"
                      />
                      {recommendedIds.has(profissional.id) && (
                        <Badge variant="secondary" className="gap-1">
                          <ThumbsUp className="h-3 w-3" />
                          Recomendado
                        </Badge>
                      )}
                    </div>

                    <h3 className="mb-1 text-lg font-semibold text-card-foreground line-clamp-1">
                      {profissional.nome}
                    </h3>
                    <p className="mb-1 text-sm font-medium text-primary line-clamp-1">
                      {profissional.cargo}
                    </p>
                    <p className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {profissional.localizacao}
                    </p>

                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {profissional.resumo}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {profissional.habilidadesTecnicas
                        .slice(0, 3)
                        .map((skill, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                      {profissional.habilidadesTecnicas.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{profissional.habilidadesTecnicas.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedProfissional && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProfissional(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-border bg-card shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <img
                  src={selectedProfissional.foto || "/placeholder.svg"}
                  alt={selectedProfissional.nome}
                  className="h-20 w-20 rounded-full object-cover ring-2 ring-primary"
                />
                <div>
                  <h2 className="text-2xl font-bold text-card-foreground">
                    {selectedProfissional.nome}
                  </h2>
                  <p className="text-lg text-primary">
                    {selectedProfissional.cargo}
                  </p>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {selectedProfissional.localizacao}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedProfissional(null)}
                className="h-10 w-10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                  <Briefcase className="h-5 w-5 text-primary" />
                  Sobre
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {selectedProfissional.resumo}
                </p>
                <div className="mt-3">
                  <Badge className="bg-primary/10 text-primary">
                    {selectedProfissional.area}
                  </Badge>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold text-card-foreground">
                  Habilidades Técnicas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfissional.habilidadesTecnicas.map(
                    (skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    )
                  )}
                </div>
              </div>

              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                  <Heart className="h-5 w-5 text-primary" />
                  Soft Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfissional.softSkills.map((skill, index) => (
                    <Badge key={index} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-semibold text-card-foreground">
                  Experiência Profissional
                </h3>
                <div className="space-y-4">
                  {selectedProfissional.experiencias.map((exp, index) => (
                    <div key={index} className="border-l-2 border-primary pl-4">
                      <h4 className="font-semibold text-card-foreground">
                        {exp.cargo}
                      </h4>
                      <p className="text-sm font-medium text-primary">
                        {exp.empresa}
                      </p>
                      <p className="text-xs text-muted-foreground mb-2">
                        {exp.inicio} - {exp.fim}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {exp.descricao}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                  <Book className="h-5 w-5 text-primary" />
                  Formação Acadêmica
                </h3>
                <div className="space-y-3">
                  {selectedProfissional.formacao.map((form, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-card-foreground">
                        {form.curso}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {form.instituicao} - {form.ano}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedProfissional.projetos.length > 0 && (
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                    <ExternalLink className="h-5 w-5 text-primary" />
                    Projetos
                  </h3>
                  <div className="space-y-3">
                    {selectedProfissional.projetos.map((proj, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-border p-4"
                      >
                        <h4 className="mb-1 font-semibold text-card-foreground">
                          {proj.titulo}
                        </h4>
                        <p className="mb-2 text-sm text-muted-foreground">
                          {proj.descricao}
                        </p>
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          Ver projeto
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProfissional.certificacoes.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                    <Award className="h-5 w-5 text-primary" />
                    Certificações
                  </h3>
                  <ul className="space-y-2">
                    {selectedProfissional.certificacoes.map((cert, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Award className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {cert}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                  <Globe2 className="h-5 w-5 text-primary" />
                  Idiomas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfissional.idiomas.map((idioma, index) => (
                    <Badge key={index} variant="outline">
                      {idioma.idioma} - {idioma.nivel}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold text-card-foreground">
                  Áreas de Interesse
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfissional.areaInteresses.map(
                    (interesse, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-primary/10 text-primary"
                      >
                        {interesse}
                      </Badge>
                    )
                  )}
                </div>
              </div>

              <div className="flex gap-4 border-t border-border pt-6">
                <Button
                  className="flex-1 gap-2"
                  onClick={() => handleRecommend(selectedProfissional.id)}
                  variant={
                    recommendedIds.has(selectedProfissional.id)
                      ? "secondary"
                      : "default"
                  }
                >
                  <ThumbsUp className="h-4 w-4" />
                  {recommendedIds.has(selectedProfissional.id)
                    ? "Recomendado"
                    : "Recomendar profissional"}
                </Button>
                <Button
                  className="flex-1 gap-2"
                  variant="outline"
                  onClick={() => handleSendMessage(selectedProfissional.id)}
                  disabled={
                    messageStatus?.id === selectedProfissional.id &&
                    messageStatus.sent
                  }
                >
                  <Mail className="h-4 w-4" />
                  {messageStatus?.id === selectedProfissional.id &&
                  messageStatus.sent
                    ? "Mensagem enviada!"
                    : "Enviar mensagem"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
