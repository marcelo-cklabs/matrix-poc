# 🌎 **Dados Geográficos Completos - Sistema Matrix**

## 📋 **Visão Geral**

Este documento contém todos os dados geográficos para o Sistema Matrix, contemplando:
- **5 Países**: Brasil, Argentina, Uruguai, Paraguai e Equador
- **Estados/Províncias**: Todos os estados/províncias desses países
- **Cidades**: 
  - Brasil: Todas as capitais + 20 cidades mais populosas
  - Outros países: 2 maiores cidades por estado/província

---

# 🇧🇷 **BRASIL**

## **Estados (27 total)**
```typescript
// Estados do Brasil
const estadosBrasil: Estado[] = [
  // Região Norte
  { id: "br-ac", nome: "Acre", sigla: "AC", paisId: "brasil" },
  { id: "br-ap", nome: "Amapá", sigla: "AP", paisId: "brasil" },
  { id: "br-am", nome: "Amazonas", sigla: "AM", paisId: "brasil" },
  { id: "br-pa", nome: "Pará", sigla: "PA", paisId: "brasil" },
  { id: "br-ro", nome: "Rondônia", sigla: "RO", paisId: "brasil" },
  { id: "br-rr", nome: "Roraima", sigla: "RR", paisId: "brasil" },
  { id: "br-to", nome: "Tocantins", sigla: "TO", paisId: "brasil" },
  
  // Região Nordeste
  { id: "br-al", nome: "Alagoas", sigla: "AL", paisId: "brasil" },
  { id: "br-ba", nome: "Bahia", sigla: "BA", paisId: "brasil" },
  { id: "br-ce", nome: "Ceará", sigla: "CE", paisId: "brasil" },
  { id: "br-ma", nome: "Maranhão", sigla: "MA", paisId: "brasil" },
  { id: "br-pb", nome: "Paraíba", sigla: "PB", paisId: "brasil" },
  { id: "br-pe", nome: "Pernambuco", sigla: "PE", paisId: "brasil" },
  { id: "br-pi", nome: "Piauí", sigla: "PI", paisId: "brasil" },
  { id: "br-rn", nome: "Rio Grande do Norte", sigla: "RN", paisId: "brasil" },
  { id: "br-se", nome: "Sergipe", sigla: "SE", paisId: "brasil" },
  
  // Região Centro-Oeste
  { id: "br-go", nome: "Goiás", sigla: "GO", paisId: "brasil" },
  { id: "br-mt", nome: "Mato Grosso", sigla: "MT", paisId: "brasil" },
  { id: "br-ms", nome: "Mato Grosso do Sul", sigla: "MS", paisId: "brasil" },
  { id: "br-df", nome: "Distrito Federal", sigla: "DF", paisId: "brasil" },
  
  // Região Sudeste
  { id: "br-es", nome: "Espírito Santo", sigla: "ES", paisId: "brasil" },
  { id: "br-mg", nome: "Minas Gerais", sigla: "MG", paisId: "brasil" },
  { id: "br-rj", nome: "Rio de Janeiro", sigla: "RJ", paisId: "brasil" },
  { id: "br-sp", nome: "São Paulo", sigla: "SP", paisId: "brasil" },
  
  // Região Sul
  { id: "br-pr", nome: "Paraná", sigla: "PR", paisId: "brasil" },
  { id: "br-rs", nome: "Rio Grande do Sul", sigla: "RS", paisId: "brasil" },
  { id: "br-sc", nome: "Santa Catarina", sigla: "SC", paisId: "brasil" }
];
```

## **Cidades do Brasil (47 cidades)**
```typescript
// Capitais (27) + 20 cidades mais populosas
const cidadesBrasil: Cidade[] = [
  // CAPITAIS
  { id: "cidade-br-001", nome: "Rio Branco", estadoId: "br-ac", paisId: "brasil" },
  { id: "cidade-br-002", nome: "Macapá", estadoId: "br-ap", paisId: "brasil" },
  { id: "cidade-br-003", nome: "Manaus", estadoId: "br-am", paisId: "brasil" },
  { id: "cidade-br-004", nome: "Belém", estadoId: "br-pa", paisId: "brasil" },
  { id: "cidade-br-005", nome: "Porto Velho", estadoId: "br-ro", paisId: "brasil" },
  { id: "cidade-br-006", nome: "Boa Vista", estadoId: "br-rr", paisId: "brasil" },
  { id: "cidade-br-007", nome: "Palmas", estadoId: "br-to", paisId: "brasil" },
  { id: "cidade-br-008", nome: "Maceió", estadoId: "br-al", paisId: "brasil" },
  { id: "cidade-br-009", nome: "Salvador", estadoId: "br-ba", paisId: "brasil" },
  { id: "cidade-br-010", nome: "Fortaleza", estadoId: "br-ce", paisId: "brasil" },
  { id: "cidade-br-011", nome: "São Luís", estadoId: "br-ma", paisId: "brasil" },
  { id: "cidade-br-012", nome: "João Pessoa", estadoId: "br-pb", paisId: "brasil" },
  { id: "cidade-br-013", nome: "Recife", estadoId: "br-pe", paisId: "brasil" },
  { id: "cidade-br-014", nome: "Teresina", estadoId: "br-pi", paisId: "brasil" },
  { id: "cidade-br-015", nome: "Natal", estadoId: "br-rn", paisId: "brasil" },
  { id: "cidade-br-016", nome: "Aracaju", estadoId: "br-se", paisId: "brasil" },
  { id: "cidade-br-017", nome: "Goiânia", estadoId: "br-go", paisId: "brasil" },
  { id: "cidade-br-018", nome: "Cuiabá", estadoId: "br-mt", paisId: "brasil" },
  { id: "cidade-br-019", nome: "Campo Grande", estadoId: "br-ms", paisId: "brasil" },
  { id: "cidade-br-020", nome: "Brasília", estadoId: "br-df", paisId: "brasil" },
  { id: "cidade-br-021", nome: "Vitória", estadoId: "br-es", paisId: "brasil" },
  { id: "cidade-br-022", nome: "Belo Horizonte", estadoId: "br-mg", paisId: "brasil" },
  { id: "cidade-br-023", nome: "Rio de Janeiro", estadoId: "br-rj", paisId: "brasil" },
  { id: "cidade-br-024", nome: "São Paulo", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-025", nome: "Curitiba", estadoId: "br-pr", paisId: "brasil" },
  { id: "cidade-br-026", nome: "Porto Alegre", estadoId: "br-rs", paisId: "brasil" },
  { id: "cidade-br-027", nome: "Florianópolis", estadoId: "br-sc", paisId: "brasil" },
  
  // 20 CIDADES MAIS POPULOSAS (não-capitais)
  { id: "cidade-br-028", nome: "Guarulhos", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-029", nome: "Campinas", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-030", nome: "São Bernardo do Campo", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-031", nome: "Nova Iguaçu", estadoId: "br-rj", paisId: "brasil" },
  { id: "cidade-br-032", nome: "Duque de Caxias", estadoId: "br-rj", paisId: "brasil" },
  { id: "cidade-br-033", nome: "Santo André", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-034", nome: "São José dos Campos", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-035", nome: "Ribeirão Preto", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-036", nome: "Uberlândia", estadoId: "br-mg", paisId: "brasil" },
  { id: "cidade-br-037", nome: "Contagem", estadoId: "br-mg", paisId: "brasil" },
  { id: "cidade-br-038", nome: "Sorocaba", estadoId: "br-sp", paisId: "brasil" },
  { id: "cidade-br-039", nome: "Aracaju", estadoId: "br-se", paisId: "brasil" },
  { id: "cidade-br-040", nome: "Feira de Santana", estadoId: "br-ba", paisId: "brasil" },
  { id: "cidade-br-041", nome: "Joinville", estadoId: "br-sc", paisId: "brasil" },
  { id: "cidade-br-042", nome: "Londrina", estadoId: "br-pr", paisId: "brasil" },
  { id: "cidade-br-043", nome: "Ananindeua", estadoId: "br-pa", paisId: "brasil" },
  { id: "cidade-br-044", nome: "Niterói", estadoId: "br-rj", paisId: "brasil" },
  { id: "cidade-br-045", nome: "Caxias do Sul", estadoId: "br-rs", paisId: "brasil" },
  { id: "cidade-br-046", nome: "Aparecida de Goiânia", estadoId: "br-go", paisId: "brasil" },
  { id: "cidade-br-047", nome: "Campos dos Goytacazes", estadoId: "br-rj", paisId: "brasil" }
];
```

---

# 🇦🇷 **ARGENTINA**

## **Províncias (24 total)**
```typescript
const estadosArgentina: Estado[] = [
  { id: "ar-ba", nome: "Buenos Aires", sigla: "BA", paisId: "argentina" },
  { id: "ar-ct", nome: "Catamarca", sigla: "CT", paisId: "argentina" },
  { id: "ar-ch", nome: "Chaco", sigla: "CH", paisId: "argentina" },
  { id: "ar-cu", nome: "Chubut", sigla: "CU", paisId: "argentina" },
  { id: "ar-cb", nome: "Córdoba", sigla: "CB", paisId: "argentina" },
  { id: "ar-co", nome: "Corrientes", sigla: "CO", paisId: "argentina" },
  { id: "ar-er", nome: "Entre Ríos", sigla: "ER", paisId: "argentina" },
  { id: "ar-fo", nome: "Formosa", sigla: "FO", paisId: "argentina" },
  { id: "ar-ju", nome: "Jujuy", sigla: "JU", paisId: "argentina" },
  { id: "ar-lp", nome: "La Pampa", sigla: "LP", paisId: "argentina" },
  { id: "ar-lr", nome: "La Rioja", sigla: "LR", paisId: "argentina" },
  { id: "ar-me", nome: "Mendoza", sigla: "ME", paisId: "argentina" },
  { id: "ar-mi", nome: "Misiones", sigla: "MI", paisId: "argentina" },
  { id: "ar-ne", nome: "Neuquén", sigla: "NE", paisId: "argentina" },
  { id: "ar-rn", nome: "Río Negro", sigla: "RN", paisId: "argentina" },
  { id: "ar-sa", nome: "Salta", sigla: "SA", paisId: "argentina" },
  { id: "ar-sj", nome: "San Juan", sigla: "SJ", paisId: "argentina" },
  { id: "ar-sl", nome: "San Luis", sigla: "SL", paisId: "argentina" },
  { id: "ar-sc", nome: "Santa Cruz", sigla: "SC", paisId: "argentina" },
  { id: "ar-sf", nome: "Santa Fe", sigla: "SF", paisId: "argentina" },
  { id: "ar-se", nome: "Santiago del Estero", sigla: "SE", paisId: "argentina" },
  { id: "ar-tf", nome: "Tierra del Fuego", sigla: "TF", paisId: "argentina" },
  { id: "ar-tu", nome: "Tucumán", sigla: "TU", paisId: "argentina" },
  { id: "ar-cf", nome: "Ciudad Autónoma de Buenos Aires", sigla: "CF", paisId: "argentina" }
];
```

## **Cidades da Argentina (48 cidades - 2 por província)**
```typescript
const cidadesArgentina: Cidade[] = [
  // Buenos Aires
  { id: "cidade-ar-001", nome: "La Plata", estadoId: "ar-ba", paisId: "argentina" },
  { id: "cidade-ar-002", nome: "Mar del Plata", estadoId: "ar-ba", paisId: "argentina" },
  
  // Catamarca
  { id: "cidade-ar-003", nome: "San Fernando del Valle de Catamarca", estadoId: "ar-ct", paisId: "argentina" },
  { id: "cidade-ar-004", nome: "Belén", estadoId: "ar-ct", paisId: "argentina" },
  
  // Chaco
  { id: "cidade-ar-005", nome: "Resistencia", estadoId: "ar-ch", paisId: "argentina" },
  { id: "cidade-ar-006", nome: "Barranqueras", estadoId: "ar-ch", paisId: "argentina" },
  
  // Chubut
  { id: "cidade-ar-007", nome: "Rawson", estadoId: "ar-cu", paisId: "argentina" },
  { id: "cidade-ar-008", nome: "Comodoro Rivadavia", estadoId: "ar-cu", paisId: "argentina" },
  
  // Córdoba
  { id: "cidade-ar-009", nome: "Córdoba", estadoId: "ar-cb", paisId: "argentina" },
  { id: "cidade-ar-010", nome: "Río Cuarto", estadoId: "ar-cb", paisId: "argentina" },
  
  // Corrientes
  { id: "cidade-ar-011", nome: "Corrientes", estadoId: "ar-co", paisId: "argentina" },
  { id: "cidade-ar-012", nome: "Goya", estadoId: "ar-co", paisId: "argentina" },
  
  // Entre Ríos
  { id: "cidade-ar-013", nome: "Paraná", estadoId: "ar-er", paisId: "argentina" },
  { id: "cidade-ar-014", nome: "Concordia", estadoId: "ar-er", paisId: "argentina" },
  
  // Formosa
  { id: "cidade-ar-015", nome: "Formosa", estadoId: "ar-fo", paisId: "argentina" },
  { id: "cidade-ar-016", nome: "Clorinda", estadoId: "ar-fo", paisId: "argentina" },
  
  // Jujuy
  { id: "cidade-ar-017", nome: "San Salvador de Jujuy", estadoId: "ar-ju", paisId: "argentina" },
  { id: "cidade-ar-018", nome: "Palpalá", estadoId: "ar-ju", paisId: "argentina" },
  
  // La Pampa
  { id: "cidade-ar-019", nome: "Santa Rosa", estadoId: "ar-lp", paisId: "argentina" },
  { id: "cidade-ar-020", nome: "General Pico", estadoId: "ar-lp", paisId: "argentina" },
  
  // La Rioja
  { id: "cidade-ar-021", nome: "La Rioja", estadoId: "ar-lr", paisId: "argentina" },
  { id: "cidade-ar-022", nome: "Chilecito", estadoId: "ar-lr", paisId: "argentina" },
  
  // Mendoza
  { id: "cidade-ar-023", nome: "Mendoza", estadoId: "ar-me", paisId: "argentina" },
  { id: "cidade-ar-024", nome: "San Rafael", estadoId: "ar-me", paisId: "argentina" },
  
  // Misiones
  { id: "cidade-ar-025", nome: "Posadas", estadoId: "ar-mi", paisId: "argentina" },
  { id: "cidade-ar-026", nome: "Oberá", estadoId: "ar-mi", paisId: "argentina" },
  
  // Neuquén
  { id: "cidade-ar-027", nome: "Neuquén", estadoId: "ar-ne", paisId: "argentina" },
  { id: "cidade-ar-028", nome: "Cutral Có", estadoId: "ar-ne", paisId: "argentina" },
  
  // Río Negro
  { id: "cidade-ar-029", nome: "Viedma", estadoId: "ar-rn", paisId: "argentina" },
  { id: "cidade-ar-030", nome: "San Carlos de Bariloche", estadoId: "ar-rn", paisId: "argentina" },
  
  // Salta
  { id: "cidade-ar-031", nome: "Salta", estadoId: "ar-sa", paisId: "argentina" },
  { id: "cidade-ar-032", nome: "San Ramón de la Nueva Orán", estadoId: "ar-sa", paisId: "argentina" },
  
  // San Juan
  { id: "cidade-ar-033", nome: "San Juan", estadoId: "ar-sj", paisId: "argentina" },
  { id: "cidade-ar-034", nome: "Rawson", estadoId: "ar-sj", paisId: "argentina" },
  
  // San Luis
  { id: "cidade-ar-035", nome: "San Luis", estadoId: "ar-sl", paisId: "argentina" },
  { id: "cidade-ar-036", nome: "Villa Mercedes", estadoId: "ar-sl", paisId: "argentina" },
  
  // Santa Cruz
  { id: "cidade-ar-037", nome: "Río Gallegos", estadoId: "ar-sc", paisId: "argentina" },
  { id: "cidade-ar-038", nome: "Caleta Olivia", estadoId: "ar-sc", paisId: "argentina" },
  
  // Santa Fe
  { id: "cidade-ar-039", nome: "Santa Fe", estadoId: "ar-sf", paisId: "argentina" },
  { id: "cidade-ar-040", nome: "Rosario", estadoId: "ar-sf", paisId: "argentina" },
  
  // Santiago del Estero
  { id: "cidade-ar-041", nome: "Santiago del Estero", estadoId: "ar-se", paisId: "argentina" },
  { id: "cidade-ar-042", nome: "La Banda", estadoId: "ar-se", paisId: "argentina" },
  
  // Tierra del Fuego
  { id: "cidade-ar-043", nome: "Ushuaia", estadoId: "ar-tf", paisId: "argentina" },
  { id: "cidade-ar-044", nome: "Río Grande", estadoId: "ar-tf", paisId: "argentina" },
  
  // Tucumán
  { id: "cidade-ar-045", nome: "San Miguel de Tucumán", estadoId: "ar-tu", paisId: "argentina" },
  { id: "cidade-ar-046", nome: "Tafí Viejo", estadoId: "ar-tu", paisId: "argentina" },
  
  // Ciudad Autónoma de Buenos Aires
  { id: "cidade-ar-047", nome: "Buenos Aires", estadoId: "ar-cf", paisId: "argentina" },
  { id: "cidade-ar-048", nome: "Puerto Madero", estadoId: "ar-cf", paisId: "argentina" }
];
```

---

# 🇺🇾 **URUGUAI**

## **Departamentos (19 total)**
```typescript
const estadosUruguai: Estado[] = [
  { id: "uy-ar", nome: "Artigas", sigla: "AR", paisId: "uruguai" },
  { id: "uy-ca", nome: "Canelones", sigla: "CA", paisId: "uruguai" },
  { id: "uy-cl", nome: "Cerro Largo", sigla: "CL", paisId: "uruguai" },
  { id: "uy-co", nome: "Colonia", sigla: "CO", paisId: "uruguai" },
  { id: "uy-du", nome: "Durazno", sigla: "DU", paisId: "uruguai" },
  { id: "uy-fs", nome: "Flores", sigla: "FS", paisId: "uruguai" },
  { id: "uy-fd", nome: "Florida", sigla: "FD", paisId: "uruguai" },
  { id: "uy-la", nome: "Lavalleja", sigla: "LA", paisId: "uruguai" },
  { id: "uy-ma", nome: "Maldonado", sigla: "MA", paisId: "uruguai" },
  { id: "uy-mo", nome: "Montevideo", sigla: "MO", paisId: "uruguai" },
  { id: "uy-pa", nome: "Paysandú", sigla: "PA", paisId: "uruguai" },
  { id: "uy-rn", nome: "Río Negro", sigla: "RN", paisId: "uruguai" },
  { id: "uy-rv", nome: "Rivera", sigla: "RV", paisId: "uruguai" },
  { id: "uy-ro", nome: "Rocha", sigla: "RO", paisId: "uruguai" },
  { id: "uy-sa", nome: "Salto", sigla: "SA", paisId: "uruguai" },
  { id: "uy-sj", nome: "San José", sigla: "SJ", paisId: "uruguai" },
  { id: "uy-so", nome: "Soriano", sigla: "SO", paisId: "uruguai" },
  { id: "uy-ta", nome: "Tacuarembó", sigla: "TA", paisId: "uruguai" },
  { id: "uy-tt", nome: "Treinta y Tres", sigla: "TT", paisId: "uruguai" }
];
```

## **Cidades do Uruguai (38 cidades - 2 por departamento)**
```typescript
const cidadesUruguai: Cidade[] = [
  // Artigas
  { id: "cidade-uy-001", nome: "Artigas", estadoId: "uy-ar", paisId: "uruguai" },
  { id: "cidade-uy-002", nome: "Bella Unión", estadoId: "uy-ar", paisId: "uruguai" },
  
  // Canelones
  { id: "cidade-uy-003", nome: "Canelones", estadoId: "uy-ca", paisId: "uruguai" },
  { id: "cidade-uy-004", nome: "Las Piedras", estadoId: "uy-ca", paisId: "uruguai" },
  
  // Cerro Largo
  { id: "cidade-uy-005", nome: "Melo", estadoId: "uy-cl", paisId: "uruguai" },
  { id: "cidade-uy-006", nome: "Río Branco", estadoId: "uy-cl", paisId: "uruguai" },
  
  // Colonia
  { id: "cidade-uy-007", nome: "Colonia del Sacramento", estadoId: "uy-co", paisId: "uruguai" },
  { id: "cidade-uy-008", nome: "Juan Lacaze", estadoId: "uy-co", paisId: "uruguai" },
  
  // Durazno
  { id: "cidade-uy-009", nome: "Durazno", estadoId: "uy-du", paisId: "uruguai" },
  { id: "cidade-uy-010", nome: "Sarandí del Yí", estadoId: "uy-du", paisId: "uruguai" },
  
  // Flores
  { id: "cidade-uy-011", nome: "Trinidad", estadoId: "uy-fs", paisId: "uruguai" },
  { id: "cidade-uy-012", nome: "Ismael Cortinas", estadoId: "uy-fs", paisId: "uruguai" },
  
  // Florida
  { id: "cidade-uy-013", nome: "Florida", estadoId: "uy-fd", paisId: "uruguai" },
  { id: "cidade-uy-014", nome: "Sarandí Grande", estadoId: "uy-fd", paisId: "uruguai" },
  
  // Lavalleja
  { id: "cidade-uy-015", nome: "Minas", estadoId: "uy-la", paisId: "uruguai" },
  { id: "cidade-uy-016", nome: "José Pedro Varela", estadoId: "uy-la", paisId: "uruguai" },
  
  // Maldonado
  { id: "cidade-uy-017", nome: "Maldonado", estadoId: "uy-ma", paisId: "uruguai" },
  { id: "cidade-uy-018", nome: "Punta del Este", estadoId: "uy-ma", paisId: "uruguai" },
  
  // Montevideo
  { id: "cidade-uy-019", nome: "Montevideo", estadoId: "uy-mo", paisId: "uruguai" },
  { id: "cidade-uy-020", nome: "Carrasco", estadoId: "uy-mo", paisId: "uruguai" },
  
  // Paysandú
  { id: "cidade-uy-021", nome: "Paysandú", estadoId: "uy-pa", paisId: "uruguai" },
  { id: "cidade-uy-022", nome: "Guichón", estadoId: "uy-pa", paisId: "uruguai" },
  
  // Río Negro
  { id: "cidade-uy-023", nome: "Fray Bentos", estadoId: "uy-rn", paisId: "uruguai" },
  { id: "cidade-uy-024", nome: "Young", estadoId: "uy-rn", paisId: "uruguai" },
  
  // Rivera
  { id: "cidade-uy-025", nome: "Rivera", estadoId: "uy-rv", paisId: "uruguai" },
  { id: "cidade-uy-026", nome: "Tranqueras", estadoId: "uy-rv", paisId: "uruguai" },
  
  // Rocha
  { id: "cidade-uy-027", nome: "Rocha", estadoId: "uy-ro", paisId: "uruguai" },
  { id: "cidade-uy-028", nome: "Chuy", estadoId: "uy-ro", paisId: "uruguai" },
  
  // Salto
  { id: "cidade-uy-029", nome: "Salto", estadoId: "uy-sa", paisId: "uruguai" },
  { id: "cidade-uy-030", nome: "Constitución", estadoId: "uy-sa", paisId: "uruguai" },
  
  // San José
  { id: "cidade-uy-031", nome: "San José de Mayo", estadoId: "uy-sj", paisId: "uruguai" },
  { id: "cidade-uy-032", nome: "Ciudad del Plata", estadoId: "uy-sj", paisId: "uruguai" },
  
  // Soriano
  { id: "cidade-uy-033", nome: "Mercedes", estadoId: "uy-so", paisId: "uruguai" },
  { id: "cidade-uy-034", nome: "Dolores", estadoId: "uy-so", paisId: "uruguai" },
  
  // Tacuarembó
  { id: "cidade-uy-035", nome: "Tacuarembó", estadoId: "uy-ta", paisId: "uruguai" },
  { id: "cidade-uy-036", nome: "Paso de los Toros", estadoId: "uy-ta", paisId: "uruguai" },
  
  // Treinta y Tres
  { id: "cidade-uy-037", nome: "Treinta y Tres", estadoId: "uy-tt", paisId: "uruguai" },
  { id: "cidade-uy-038", nome: "Vergara", estadoId: "uy-tt", paisId: "uruguai" }
];
```

---

# 🇵🇾 **PARAGUAI**

## **Departamentos (18 total)**
```typescript
const estadosParaguai: Estado[] = [
  { id: "py-16", nome: "Alto Paraguay", sigla: "16", paisId: "paraguai" },
  { id: "py-10", nome: "Alto Paraná", sigla: "10", paisId: "paraguai" },
  { id: "py-13", nome: "Amambay", sigla: "13", paisId: "paraguai" },
  { id: "py-19", nome: "Boquerón", sigla: "19", paisId: "paraguai" },
  { id: "py-5", nome: "Caaguazú", sigla: "5", paisId: "paraguai" },
  { id: "py-6", nome: "Caazapá", sigla: "6", paisId: "paraguai" },
  { id: "py-14", nome: "Canindeyú", sigla: "14", paisId: "paraguai" },
  { id: "py-11", nome: "Central", sigla: "11", paisId: "paraguai" },
  { id: "py-1", nome: "Concepción", sigla: "1", paisId: "paraguai" },
  { id: "py-3", nome: "Cordillera", sigla: "3", paisId: "paraguai" },
  { id: "py-4", nome: "Guairá", sigla: "4", paisId: "paraguai" },
  { id: "py-7", nome: "Itapúa", sigla: "7", paisId: "paraguai" },
  { id: "py-8", nome: "Misiones", sigla: "8", paisId: "paraguai" },
  { id: "py-12", nome: "Ñeembucú", sigla: "12", paisId: "paraguai" },
  { id: "py-9", nome: "Paraguarí", sigla: "9", paisId: "paraguai" },
  { id: "py-15", nome: "Presidente Hayes", sigla: "15", paisId: "paraguai" },
  { id: "py-2", nome: "San Pedro", sigla: "2", paisId: "paraguai" },
  { id: "py-asuncion", nome: "Asunción", sigla: "ASU", paisId: "paraguai" }
];
```

## **Cidades do Paraguai (36 cidades - 2 por departamento)**
```typescript
const cidadesParaguai: Cidade[] = [
  // Alto Paraguay
  { id: "cidade-py-001", nome: "Fuerte Olimpo", estadoId: "py-16", paisId: "paraguai" },
  { id: "cidade-py-002", nome: "Puerto Casado", estadoId: "py-16", paisId: "paraguai" },
  
  // Alto Paraná
  { id: "cidade-py-003", nome: "Ciudad del Este", estadoId: "py-10", paisId: "paraguai" },
  { id: "cidade-py-004", nome: "Hernandarias", estadoId: "py-10", paisId: "paraguai" },
  
  // Amambay
  { id: "cidade-py-005", nome: "Pedro Juan Caballero", estadoId: "py-13", paisId: "paraguai" },
  { id: "cidade-py-006", nome: "Bella Vista", estadoId: "py-13", paisId: "paraguai" },
  
  // Boquerón
  { id: "cidade-py-007", nome: "Filadelfia", estadoId: "py-19", paisId: "paraguai" },
  { id: "cidade-py-008", nome: "Loma Plata", estadoId: "py-19", paisId: "paraguai" },
  
  // Caaguazú
  { id: "cidade-py-009", nome: "Coronel Oviedo", estadoId: "py-5", paisId: "paraguai" },
  { id: "cidade-py-010", nome: "Caaguazú", estadoId: "py-5", paisId: "paraguai" },
  
  // Caazapá
  { id: "cidade-py-011", nome: "Caazapá", estadoId: "py-6", paisId: "paraguai" },
  { id: "cidade-py-012", nome: "San Juan Nepomuceno", estadoId: "py-6", paisId: "paraguai" },
  
  // Canindeyú
  { id: "cidade-py-013", nome: "Salto del Guairá", estadoId: "py-14", paisId: "paraguai" },
  { id: "cidade-py-014", nome: "Curuguaty", estadoId: "py-14", paisId: "paraguai" },
  
  // Central
  { id: "cidade-py-015", nome: "Areguá", estadoId: "py-11", paisId: "paraguai" },
  { id: "cidade-py-016", nome: "San Lorenzo", estadoId: "py-11", paisId: "paraguai" },
  
  // Concepción
  { id: "cidade-py-017", nome: "Concepción", estadoId: "py-1", paisId: "paraguai" },
  { id: "cidade-py-018", nome: "Belén", estadoId: "py-1", paisId: "paraguai" },
  
  // Cordillera
  { id: "cidade-py-019", nome: "Caacupé", estadoId: "py-3", paisId: "paraguai" },
  { id: "cidade-py-020", nome: "Eusebio Ayala", estadoId: "py-3", paisId: "paraguai" },
  
  // Guairá
  { id: "cidade-py-021", nome: "Villarrica", estadoId: "py-4", paisId: "paraguai" },
  { id: "cidade-py-022", nome: "Borja", estadoId: "py-4", paisId: "paraguai" },
  
  // Itapúa
  { id: "cidade-py-023", nome: "Encarnación", estadoId: "py-7", paisId: "paraguai" },
  { id: "cidade-py-024", nome: "Hohenau", estadoId: "py-7", paisId: "paraguai" },
  
  // Misiones
  { id: "cidade-py-025", nome: "San Juan Bautista", estadoId: "py-8", paisId: "paraguai" },
  { id: "cidade-py-026", nome: "Ayolas", estadoId: "py-8", paisId: "paraguai" },
  
  // Ñeembucú
  { id: "cidade-py-027", nome: "Pilar", estadoId: "py-12", paisId: "paraguai" },
  { id: "cidade-py-028", nome: "Desmochados", estadoId: "py-12", paisId: "paraguai" },
  
  // Paraguarí
  { id: "cidade-py-029", nome: "Paraguarí", estadoId: "py-9", paisId: "paraguai" },
  { id: "cidade-py-030", nome: "Piribebuy", estadoId: "py-9", paisId: "paraguai" },
  
  // Presidente Hayes
  { id: "cidade-py-031", nome: "Villa Hayes", estadoId: "py-15", paisId: "paraguai" },
  { id: "cidade-py-032", nome: "Benjamín Aceval", estadoId: "py-15", paisId: "paraguai" },
  
  // San Pedro
  { id: "cidade-py-033", nome: "San Pedro", estadoId: "py-2", paisId: "paraguai" },
  { id: "cidade-py-034", nome: "Choré", estadoId: "py-2", paisId: "paraguai" },
  
  // Asunción
  { id: "cidade-py-035", nome: "Asunción", estadoId: "py-asuncion", paisId: "paraguai" },
  { id: "cidade-py-036", nome: "Fernando de la Mora", estadoId: "py-asuncion", paisId: "paraguai" }
];
```

---

# 🇪🇨 **EQUADOR**

## **Províncias (24 total)**
```typescript
const estadosEquador: Estado[] = [
  { id: "ec-a", nome: "Azuay", sigla: "A", paisId: "equador" },
  { id: "ec-b", nome: "Bolívar", sigla: "B", paisId: "equador" },
  { id: "ec-f", nome: "Cañar", sigla: "F", paisId: "equador" },
  { id: "ec-c", nome: "Carchi", sigla: "C", paisId: "equador" },
  { id: "ec-h", nome: "Chimborazo", sigla: "H", paisId: "equador" },
  { id: "ec-x", nome: "Cotopaxi", sigla: "X", paisId: "equador" },
  { id: "ec-o", nome: "El Oro", sigla: "O", paisId: "equador" },
  { id: "ec-e", nome: "Esmeraldas", sigla: "E", paisId: "equador" },
  { id: "ec-w", nome: "Galápagos", sigla: "W", paisId: "equador" },
  { id: "ec-g", nome: "Guayas", sigla: "G", paisId: "equador" },
  { id: "ec-i", nome: "Imbabura", sigla: "I", paisId: "equador" },
  { id: "ec-l", nome: "Loja", sigla: "L", paisId: "equador" },
  { id: "ec-r", nome: "Los Ríos", sigla: "R", paisId: "equador" },
  { id: "ec-m", nome: "Manabí", sigla: "M", paisId: "equador" },
  { id: "ec-s", nome: "Morona Santiago", sigla: "S", paisId: "equador" },
  { id: "ec-n", nome: "Napo", sigla: "N", paisId: "equador" },
  { id: "ec-d", nome: "Orellana", sigla: "D", paisId: "equador" },
  { id: "ec-y", nome: "Pastaza", sigla: "Y", paisId: "equador" },
  { id: "ec-p", nome: "Pichincha", sigla: "P", paisId: "equador" },
  { id: "ec-se", nome: "Santa Elena", sigla: "SE", paisId: "equador" },
  { id: "ec-sd", nome: "Santo Domingo de los Tsáchilas", sigla: "SD", paisId: "equador" },
  { id: "ec-u", nome: "Sucumbíos", sigla: "U", paisId: "equador" },
  { id: "ec-t", nome: "Tungurahua", sigla: "T", paisId: "equador" },
  { id: "ec-z", nome: "Zamora Chinchipe", sigla: "Z", paisId: "equador" }
];
```

## **Cidades do Equador (48 cidades - 2 por província)**
```typescript
const cidadesEquador: Cidade[] = [
  // Azuay
  { id: "cidade-ec-001", nome: "Cuenca", estadoId: "ec-a", paisId: "equador" },
  { id: "cidade-ec-002", nome: "Gualaceo", estadoId: "ec-a", paisId: "equador" },
  
  // Bolívar
  { id: "cidade-ec-003", nome: "Guaranda", estadoId: "ec-b", paisId: "equador" },
  { id: "cidade-ec-004", nome: "San Miguel", estadoId: "ec-b", paisId: "equador" },
  
  // Cañar
  { id: "cidade-ec-005", nome: "Azogues", estadoId: "ec-f", paisId: "equador" },
  { id: "cidade-ec-006", nome: "La Troncal", estadoId: "ec-f", paisId: "equador" },
  
  // Carchi
  { id: "cidade-ec-007", nome: "Tulcán", estadoId: "ec-c", paisId: "equador" },
  { id: "cidade-ec-008", nome: "San Gabriel", estadoId: "ec-c", paisId: "equador" },
  
  // Chimborazo
  { id: "cidade-ec-009", nome: "Riobamba", estadoId: "ec-h", paisId: "equador" },
  { id: "cidade-ec-010", nome: "Alausí", estadoId: "ec-h", paisId: "equador" },
  
  // Cotopaxi
  { id: "cidade-ec-011", nome: "Latacunga", estadoId: "ec-x", paisId: "equador" },
  { id: "cidade-ec-012", nome: "La Maná", estadoId: "ec-x", paisId: "equador" },
  
  // El Oro
  { id: "cidade-ec-013", nome: "Machala", estadoId: "ec-o", paisId: "equador" },
  { id: "cidade-ec-014", nome: "Pasaje", estadoId: "ec-o", paisId: "equador" },
  
  // Esmeraldas
  { id: "cidade-ec-015", nome: "Esmeraldas", estadoId: "ec-e", paisId: "equador" },
  { id: "cidade-ec-016", nome: "Atacames", estadoId: "ec-e", paisId: "equador" },
  
  // Galápagos
  { id: "cidade-ec-017", nome: "Puerto Baquerizo Moreno", estadoId: "ec-w", paisId: "equador" },
  { id: "cidade-ec-018", nome: "Puerto Ayora", estadoId: "ec-w", paisId: "equador" },
  
  // Guayas
  { id: "cidade-ec-019", nome: "Guayaquil", estadoId: "ec-g", paisId: "equador" },
  { id: "cidade-ec-020", nome: "Durán", estadoId: "ec-g", paisId: "equador" },
  
  // Imbabura
  { id: "cidade-ec-021", nome: "Ibarra", estadoId: "ec-i", paisId: "equador" },
  { id: "cidade-ec-022", nome: "Otavalo", estadoId: "ec-i", paisId: "equador" },
  
  // Loja
  { id: "cidade-ec-023", nome: "Loja", estadoId: "ec-l", paisId: "equador" },
  { id: "cidade-ec-024", nome: "Catamayo", estadoId: "ec-l", paisId: "equador" },
  
  // Los Ríos
  { id: "cidade-ec-025", nome: "Babahoyo", estadoId: "ec-r", paisId: "equador" },
  { id: "cidade-ec-026", nome: "Quevedo", estadoId: "ec-r", paisId: "equador" },
  
  // Manabí
  { id: "cidade-ec-027", nome: "Portoviejo", estadoId: "ec-m", paisId: "equador" },
  { id: "cidade-ec-028", nome: "Manta", estadoId: "ec-m", paisId: "equador" },
  
  // Morona Santiago
  { id: "cidade-ec-029", nome: "Macas", estadoId: "ec-s", paisId: "equador" },
  { id: "cidade-ec-030", nome: "Sucúa", estadoId: "ec-s", paisId: "equador" },
  
  // Napo
  { id: "cidade-ec-031", nome: "Tena", estadoId: "ec-n", paisId: "equador" },
  { id: "cidade-ec-032", nome: "Archidona", estadoId: "ec-n", paisId: "equador" },
  
  // Orellana
  { id: "cidade-ec-033", nome: "Francisco de Orellana", estadoId: "ec-d", paisId: "equador" },
  { id: "cidade-ec-034", nome: "Joya de los Sachas", estadoId: "ec-d", paisId: "equador" },
  
  // Pastaza
  { id: "cidade-ec-035", nome: "Puyo", estadoId: "ec-y", paisId: "equador" },
  { id: "cidade-ec-036", nome: "Shell", estadoId: "ec-y", paisId: "equador" },
  
  // Pichincha
  { id: "cidade-ec-037", nome: "Quito", estadoId: "ec-p", paisId: "equador" },
  { id: "cidade-ec-038", nome: "Cayambe", estadoId: "ec-p", paisId: "equador" },
  
  // Santa Elena
  { id: "cidade-ec-039", nome: "Santa Elena", estadoId: "ec-se", paisId: "equador" },
  { id: "cidade-ec-040", nome: "Salinas", estadoId: "ec-se", paisId: "equador" },
  
  // Santo Domingo de los Tsáchilas
  { id: "cidade-ec-041", nome: "Santo Domingo", estadoId: "ec-sd", paisId: "equador" },
  { id: "cidade-ec-042", nome: "La Concordia", estadoId: "ec-sd", paisId: "equador" },
  
  // Sucumbíos
  { id: "cidade-ec-043", nome: "Nueva Loja", estadoId: "ec-u", paisId: "equador" },
  { id: "cidade-ec-044", nome: "Shushufindi", estadoId: "ec-u", paisId: "equador" },
  
  // Tungurahua
  { id: "cidade-ec-045", nome: "Ambato", estadoId: "ec-t", paisId: "equador" },
  { id: "cidade-ec-046", nome: "Baños de Agua Santa", estadoId: "ec-t", paisId: "equador" },
  
  // Zamora Chinchipe
  { id: "cidade-ec-047", nome: "Zamora", estadoId: "ec-z", paisId: "equador" },
  { id: "cidade-ec-048", nome: "Yantzaza", estadoId: "ec-z", paisId: "equador" }
];
```

---

# 🌎 **DADOS CONSOLIDADOS**

## **Países (5 total)**
```typescript
export const paises: Pais[] = [
  { id: "brasil", nome: "Brasil", codigo: "BR" },
  { id: "argentina", nome: "Argentina", codigo: "AR" },
  { id: "uruguai", nome: "Uruguai", codigo: "UY" },
  { id: "paraguai", nome: "Paraguai", codigo: "PY" },
  { id: "equador", nome: "Equador", codigo: "EC" }
];
```

## **Resumo Quantitativo**
```typescript
const resumoGeografico = {
  paises: 5,
  estados: {
    brasil: 27,
    argentina: 24,
    uruguai: 19,
    paraguai: 18,
    equador: 24,
    total: 112
  },
  cidades: {
    brasil: 47,
    argentina: 48,
    uruguai: 38,
    paraguai: 36,
    equador: 48,
    total: 217
  }
};
```

## **Estados Consolidados (112 total)**
```typescript
export const estados: Estado[] = [
  ...estadosBrasil,
  ...estadosArgentina,
  ...estadosUruguai,
  ...estadosParaguai,
  ...estadosEquador
];
```

## **Cidades Consolidadas (217 total)**
```typescript
export const cidades: Cidade[] = [
  ...cidadesBrasil,
  ...cidadesArgentina,
  ...cidadesUruguai,
  ...cidadesParaguai,
  ...cidadesEquador
];
```

---

# 📋 **IMPLEMENTAÇÃO NO SISTEMA MATRIX**

## **Uso nos Dados Fictícios**
Agora você pode distribuir os 10 clientes entre esses países:
- **6 clientes no Brasil** (diferentes estados)
- **1 cliente na Argentina**
- **1 cliente no Uruguai**
- **1 cliente no Paraguai**
- **1 cliente no Equador**

## **Estrutura de Arquivos Sugerida**
```
src/data/
├── geografia/
│   ├── paises.ts
│   ├── estados-brasil.ts
│   ├── estados-argentina.ts
│   ├── estados-uruguai.ts
│   ├── estados-paraguai.ts
│   ├── estados-equador.ts
│   ├── cidades-brasil.ts
│   ├── cidades-argentina.ts
│   ├── cidades-uruguai.ts
│   ├── cidades-paraguai.ts
│   ├── cidades-equador.ts
│   └── index.ts
└── mock-data-v3.json
```

Estes dados darão ao Sistema Matrix uma base geográfica robusta para demonstração internacional! 🌎
