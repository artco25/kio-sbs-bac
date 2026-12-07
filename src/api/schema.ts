export const typeDefs = /* GraphQL */ `
  scalar JSON

  type Company {
    id: ID!
    name: String!
    nit: String
    address: String
    city: String
    phone: String
    email: String
    currency: String!
    receiptFooter: String
    plan: String!
    businessTypesEnabled: JSON
    catalogModeDefault: String
    settings: JSON
  }

  type User {
    id: ID!
    name: String!
    "Sólo visible para administradores (o el propio usuario)"
    email: String
    role: String!
    active: Boolean!
    employeeId: String
    posTerminal: String
    lastLoginAt: String
    roleId: String
    roleName: String
    platformRole: String
    siteId: String
  }

  "Datos mínimos del usuario para asignar domiciliarios desde el POS"
  type PosUser {
    id: ID!
    name: String!
    role: String!
  }

  "Rol personalizado de la empresa: suites a las que entra y permiso por tabla ('r' leer, 'w' escribir)"
  type CustomRole {
    id: ID!
    name: String!
    description: String
    "Rol base: define aprobaciones (admin/contador aprueban) y bloqueos de documentos"
    baseRole: String!
    suites: [String!]!
    permissions: JSON!
    userCount: Int!
  }

  type SuiteInfo {
    key: String!
    label: String!
    tables: [String!]!
  }

  type Site {
    id: ID!
    name: String!
    code: String
    kind: String
    businessType: String
    catalogMode: String
    address: String
    city: String
    phone: String
    active: Boolean!
    isDefault: Boolean!
  }

  type Warehouse {
    id: ID!
    name: String!
    code: String
    kind: String
    siteId: String
    active: Boolean!
    isDefault: Boolean!
    storageCapacity: Float!
    site: Site
  }

  type WarehouseStock {
    id: ID!
    siteId: String
    warehouseId: String!
    productId: String!
    qty: Float!
    minQty: Float!
    active: Boolean!
    warehouse: Warehouse
    product: Product
  }

  type Me {
    user: User!
    company: Company!
    "Mapa tabla → { read, write } según el rol"
    permissions: JSON!
    "Suites a las que puede ingresar"
    suites: [String!]!
    roleName: String
    platformRole: String
  }

  type AuthPayload {
    token: String!
    expiresAt: String!
    me: Me!
  }

  # ---------------------------------------------------------------- Comercial
  type Partner {
    id: ID!
    name: String
    docType: String
    docNumber: String
    email: String
    phone: String
    address: String
    city: String
    isCustomer: Boolean!
    isSupplier: Boolean!
    creditLimit: Float!
    paymentTermDays: Int!
    blocked: Boolean!
    notes: String
    "Saldo de cartera (ventas a crédito pendientes)"
    balance: Float!
    overdue: Float!
    "null si el cliente no tiene cupo definido"
    availableCredit: Float
    seller: User
    sales(limit: Int): [Sale!]!
  }
  type PartnerPage {
    total: Int!
    items: [Partner!]!
  }

  type Category {
    id: ID!
    name: String
    color: String
    sequence: Int!
    productCount: Int!
  }

  type Tag {
    id: ID!
    name: String
    color: String
    active: Boolean!
  }

  type ProductTag {
    id: ID!
    productId: String!
    tagId: String!
    tag: Tag
  }

  type RequisitionLine {
    id: ID!
    requisitionId: String!
    productId: String!
    qtyRequested: Float!
    qtyDispatched: Float!
    qtyReceived: Float!
    notes: String
    product: Product
  }

  type Requisition {
    id: ID!
    siteId: String
    fromWarehouseId: String!
    toWarehouseId: String!
    status: String!
    requestedBy: String
    approvedBy: String
    notes: String
    requestedAt: String
    approvedAt: String
    dispatchedAt: String
    receivedAt: String
    createdAt: String
    fromWarehouse: Warehouse
    toWarehouse: Warehouse
    lines: [RequisitionLine!]!
  }

  type StockMove {
    id: ID!
    productId: String
    qty: Float!
    kind: String
    refId: String
    date: String
    unitCost: Float!
    notes: String
    createdAt: String
    siteId: String
    warehouseId: String
    warehouseToId: String
    product: Product
  }

  type Product {
    id: ID!
    name: String
    sku: String
    barcode: String
    unit: String
    price: Float!
    cost: Float!
    taxRate: Float!
    trackStock: Boolean!
    minStock: Float!
    availablePos: Boolean!
    active: Boolean!
    stock: Float!
    description: String
    shortDescription: String
    brand: String
    weight: Float!
    volume: Float!
    cum: String
    color: String
    flavor: String
    category: Category
    tags: [Tag!]!
  }
  type ProductPage {
    total: Int!
    items: [Product!]!
  }

  type Sale {
    id: ID!
    number: String
    channel: String
    date: String
    dueDate: String
    status: String
    paymentMode: String
    posSessionId: String
    siteId: String
    kitchenStatus: String
    tableRef: String
    deliveryUserId: String
    deliveryRiderName: String
    deliveryAddress: String
    deliveryStatus: String
    deliveryCollectedAt: String
    deliveryCollectedAmount: Float
    subtotal: Float!
    discountTotal: Float!
    taxTotal: Float!
    total: Float!
    paid: Float!
    balance: Float!
    notes: String
    partner: Partner
    seller: User
    site: Site
    lines: [SaleLine!]!
    payments: [Payment!]!
  }
  type SalePage {
    total: Int!
    amount: Float!
    items: [Sale!]!
  }
  type SaleLine {
    id: ID!
    productId: String
    name: String
    qty: Float!
    price: Float!
    discountPct: Float!
    taxRate: Float!
    subtotal: Float!
    tax: Float!
    total: Float!
  }

  # ---------------------------------------------------------------- POS
  type MethodTotal {
    method: String!
    amount: Float!
    count: Int!
  }
  type PosSession {
    id: ID!
    number: String
    terminal: String
    status: String
    openedAt: String
    closedAt: String
    openingCash: Float!
    expectedCash: Float!
    countedCash: Float!
    difference: Float!
    salesTotal: Float!
    salesCount: Int!
    siteId: String
    user: User
    byMethod: [MethodTotal!]!
  }

  # ---------------------------------------------------------------- Financiero
  type Payment {
    id: ID!
    number: String
    kind: String
    date: String
    method: String
    amount: Float!
    reference: String
    saleId: String
    posSessionId: String
    siteId: String
    notes: String
    partner: Partner
    sale: Sale
  }
  type Expense {
    id: ID!
    number: String
    date: String
    concept: String
    category: String
    amount: Float!
    tax: Float!
    status: String
    approvedAt: String
    notes: String
    siteId: String
    partner: Partner
    requestedBy: User
    approvedBy: User
  }

  # ---------------------------------------------------------------- Personal y nómina
  type Employee {
    id: ID!
    name: String
    docType: String
    docNumber: String
    email: String
    phone: String
    position: String
    department: String
    salary: Float!
    startDate: String
    endDate: String
    contractType: String
    payFrequency: String
    transportAid: Boolean!
    eps: String
    afp: String
    arlRisk: Int
    integralSalary: Boolean
    bankName: String
    bankAccount: String
    userId: String
    user: User
    active: Boolean!
    payslips(limit: Int): [Payslip!]!
    leaveRequests: [LeaveRequest!]!
  }
  type Payslip {
    id: ID!
    number: String
    period: String
    dateFrom: String
    dateTo: String
    days: Float!
    basic: Float!
    transport: Float!
    overtime: Float!
    otherEarnings: Float!
    totalEarnings: Float!
    health: Float!
    pension: Float!
    solidarity: Float!
    otherDeductions: Float!
    totalDeductions: Float!
    net: Float!
    employerCost: Float!
    status: String
    detail: JSON
    employee: Employee
  }
  type Novelty {
    id: ID!
    employeeId: String
    period: String
    date: String
    type: String
    quantity: Float!
    amount: Float!
    payslipId: String
    notes: String
    employee: Employee
  }

  type LeaveRequest {
    id: ID!
    type: String
    dateFrom: String
    dateTo: String
    days: Float!
    paid: Boolean!
    status: String
    notes: String
    employee: Employee
  }
  type PayrollParams {
    year: Int!
    smmlv: Float!
    transportAid: Float!
    uvt: Float!
    healthPct: Float!
    pensionPct: Float!
    hoursDivisor: Float!
    sundaySurcharge: Float!
    notes: String
  }

  # ---------------------------------------------------------------- Panel KIO
  type Kpi {
    key: String!
    label: String!
    value: Float!
    previous: Float!
  }
  type MonthPoint {
    month: String!
    sales: Float!
    expenses: Float!
  }
  type AgingBucket {
    bucket: String!
    amount: Float!
    count: Int!
  }
  type TopProduct {
    productId: String
    name: String!
    qty: Float!
    total: Float!
  }
  type DayPoint {
    date: String!
    sales: Float!
    orders: Int!
    expenses: Float!
  }
  "Ventas por día de la semana (0 = domingo) y franja de 2 horas"
  type HeatCell {
    weekday: Int!
    hour: Int!
    amount: Float!
    count: Int!
  }
  type Dashboard {
    from: String!
    to: String!
    kpis: [Kpi!]!
    months: [MonthPoint!]!
    aging: [AgingBucket!]!
    topProducts: [TopProduct!]!
    daily: [DayPoint!]!
    heatmap: [HeatCell!]!
    byMethod: [MethodTotal!]!
    recent: [Sale!]!
  }

  type Device {
    id: ID!
    name: String
    platform: String
    appVersion: String
    lastSyncAt: String
    lastCursor: Int!
    pending: Int!
    siteId: String
    terminalCode: String
    section: String
    macAddress: String
    hardwareId: String
    user: User
  }

  type PlatformCompany {
    id: ID!
    name: String!
    nit: String
    email: String
    phone: String
    city: String
    plan: String!
    active: Boolean!
    createdAt: String
    usersCount: Int!
    salesCount: Int!
    salesTotal: Float!
    lastActivityAt: String
  }

  type WebCount {
    key: String!
    count: Int!
  }

  type WebEvent {
    at: String!
    type: String!
    key: String
    path: String
  }

  "Prospecto de la web de ARTIX (visitante que aceptó cookies y/o dejó sus datos). Solo plataforma."
  type WebVisitor {
    id: ID!
    firstSeenAt: String
    lastSeenAt: String
    visits: Int!
    country: String
    region: String
    city: String
    lang: String
    timezone: String
    device: String
    referrer: String
    os: String
    browser: String
    screen: String
    entryPath: String
    "direct | search | social | email | campaign | referral"
    sourceKind: String
    "Segundos de actividad real en el sitio"
    engagedSeconds: Int!
    "Mayor profundidad de lectura (0-100)"
    maxScroll: Int!
    priceViews: Int!
    formStarts: Int!
    "Interés 0-100: ≥60 caliente, 30-59 tibio"
    score: Int!
    utmSource: String
    utmMedium: String
    utmCampaign: String
    "{ modules: {id: n}, venues: {id: n}, pages: {ruta: n} }"
    interests: JSON
    "Lo que el asesor de IA aprendió en la charla: {negocio, sedes, dolor, interes, urgencia, pais, recomendado}"
    profile: JSON
    demo: Int!
    wa: Int!
    name: String
    company: String
    email: String
    phone: String
    message: String
    service: String
    leadAt: String
    "Aceptó recibir propuestas y novedades (único caso en que se le envían campañas)"
    optIn: Boolean!
    "Tipo de negocio / tema que declaró"
    topic: String
    "visitor | lead | contacted | proposal | won | lost"
    status: String!
    notes: String
    events: [WebEvent!]
    "Conversación con el asesor de IA (solo si aceptó cookies)"
    chats: [WebChat!]
  }

  type ProposalSuggestion {
    key: String!
    label: String!
    "Por qué conviene ofrecérselo (lo dice la IA)"
    why: String!
    "unico | mensual | anual"
    period: String!
    "Precio guardado de otras propuestas; null si aún no lo has puesto"
    price: Float
    currency: String!
  }

  type ProposalPlan {
    summary: String!
    items: [ProposalSuggestion!]!
  }

  input ProposalItemInput {
    key: String!
    price: Float!
    "COP | USD | MXN"
    currency: String!
    "unico | mensual | anual"
    period: String!
    why: String
  }

  type ProposalDraft {
    subject: String!
    "Texto del correo (con la tabla de inversión armada por el código)"
    body: String!
    "Mensaje corto para WhatsApp"
    whatsapp: String!
  }

  type WebChat {
    at: String!
    role: String!
    content: String!
  }

  type WebDay {
    day: String!
    "Páginas vistas"
    views: Int!
    "Entradas al sitio (visitas)"
    landings: Int!
  }

  "Panorama ANÓNIMO de visitas (todas, acepten o no cookies): solo contadores, sin identificadores de persona"
  type WebTraffic {
    views: Int!
    landings: Int!
    leads: Int!
    daily: [WebDay!]!
    paths: [WebCount!]!
    landingPaths: [WebCount!]!
    countries: [WebCount!]!
    sources: [WebCount!]!
    devices: [WebCount!]!
    events: [WebCount!]!
  }

  type LiveHit {
    at: String!
    "visit = entrada al sitio · view = página vista · lead = dejó sus datos"
    kind: String!
    path: String
    country: String
    city: String
    lat: Float!
    lon: Float!
  }

  "Monitor en vivo: solo hora, lugar aproximado y página; se borra a las 24 horas"
  type WebLive {
    visits: Int!
    views: Int!
    leads: Int!
    hits: [LiveHit!]!
    perMinute: [WebCount!]!
    cities: [WebCount!]!
    paths: [WebCount!]!
  }

  type WebCityStat {
    city: String!
    country: String
    lat: Float
    lon: Float
    count: Int!
  }

  type WebStats {
    total: Int!
    leads: Int!
    optIn: Int!
    hot: Int!
    sources: [WebCount!]!
    active7: Int!
    countries: [WebCount!]!
    modules: [WebCount!]!
    venues: [WebCount!]!
  }

  type License {
    id: ID!
    "hosted = empresa en este backend · remote = backend esclavo que valida su llave aquí"
    kind: String!
    companyId: ID
    companyName: String
    customer: String
    licenseKey: String!
    status: String!
    "active | suspended | expired | not_started"
    state: String!
    stateMessage: String
    startsAt: String
    endsAt: String
    maxDevices: Int
    maxUsers: Int
    modules: [String!]
    notes: String
    devicesUsed: Int
    usersUsed: Int
    lastCheckAt: String
    createdAt: String
  }

  input LicenseInput {
    id: ID
    kind: String
    companyId: ID
    customer: String
    status: String
    startsAt: String
    endsAt: String
    maxDevices: Int
    maxUsers: Int
    modules: [String!]
    notes: String
    regenerateKey: Boolean
  }

  input LicensedCompanyInput {
    companyName: String!
    nit: String
    city: String
    phone: String
    email: String
    adminName: String!
    adminEmail: String!
    adminPassword: String!
    status: String
    startsAt: String
    endsAt: String
    maxDevices: Int
    maxUsers: Int
    modules: [String!]
    notes: String
  }

  type Query {
    me: Me!
    company: Company!
    users: [User!]!
    posUsers: [PosUser!]!
    roles: [CustomRole!]!
    suites: [SuiteInfo!]!
    "true si el auto-registro de empresas está habilitado"
    signupEnabled: Boolean!
    devices: [Device!]!
    sites: [Site!]!
    warehouses(siteId: String): [Warehouse!]!
    warehouseStocks(warehouseId: ID, productId: ID, siteId: ID): [WarehouseStock!]!
    requisitions(status: String, siteId: ID): [Requisition!]!
    requisition(id: ID!): Requisition
    platformCompanies: [PlatformCompany!]!
    platformUsers: [User!]!
    licenses: [License!]!
    webVisitors(country: String, status: String, onlyContact: Boolean, onlyOptIn: Boolean, minScore: Int, sort: String, limit: Int): [WebVisitor!]!
    webVisitor(id: ID!): WebVisitor
    webStats: WebStats!
    "Panorama anónimo de visitas de los últimos días indicados (por defecto 30)"
    webTraffic(days: Int): WebTraffic!
    "Mapa en tiempo real de los últimos minutos indicados (por defecto 30). Solo plataforma."
    webLive(minutes: Int): WebLive!
    "Visitas por ciudad con coordenadas aproximadas. Solo plataforma."
    webCities(days: Int): [WebCityStat!]!

    partners(search: String, customers: Boolean, suppliers: Boolean, withBalance: Boolean, limit: Int, offset: Int): PartnerPage!
    partner(id: ID!): Partner
    categories: [Category!]!
    tags: [Tag!]!
    productTags(productId: ID): [ProductTag!]!
    stockMoves(productId: ID, kind: String, limit: Int): [StockMove!]!
    products(search: String, categoryId: ID, lowStock: Boolean, limit: Int, offset: Int): ProductPage!
    product(id: ID!): Product
    sales(search: String, channel: String, status: String, partnerId: ID, posSessionId: ID, siteId: ID, from: String, to: String, limit: Int, offset: Int): SalePage!
    sale(id: ID!): Sale
    "Ventas a crédito con saldo pendiente (cartera)"
    receivables(partnerId: ID, overdueOnly: Boolean): [Sale!]!

    posSessions(status: String, terminal: String, limit: Int): [PosSession!]!
    posSession(id: ID!): PosSession

    payments(kind: String, from: String, to: String, limit: Int): [Payment!]!
    expenses(status: String, from: String, to: String, limit: Int): [Expense!]!

    employees(active: Boolean): [Employee!]!
    employee(id: ID!): Employee
    payslips(period: String, employeeId: ID): [Payslip!]!
    leaveRequests(status: String): [LeaveRequest!]!
    "Novedades de nómina por periodo (YYYY-MM) o rango de fechas"
    novelties(period: String, employeeId: ID, from: String, to: String): [Novelty!]!
    payrollParams(year: Int): PayrollParams

    dashboard(from: String, to: String): Dashboard!
  }

  input UserInput {
    name: String!
    email: String!
    password: String!
    role: String!
    roleId: ID
    posTerminal: String
    employeeId: String
    siteId: ID
  }
  input UserUpdate {
    name: String
    role: String
    "Rol personalizado; null quita el rol personalizado y vuelve al rol base"
    roleId: ID
    active: Boolean
    password: String
    posTerminal: String
    employeeId: String
    siteId: ID
  }
  input PlatformUserInput {
    name: String!
    email: String!
    password: String!
    "owner | admin | viewer"
    platformRole: String!
    companyId: ID
  }
  input PlatformUserUpdate {
    name: String
    platformRole: String
    active: Boolean
    password: String
  }
  input RoleInput {
    id: ID
    name: String!
    description: String
    baseRole: String!
    suites: [String!]!
    permissions: JSON!
  }
  input SignupInput {
    companyName: String!
    nit: String
    city: String
    phone: String
    name: String!
    email: String!
    password: String!
    businessType: String
    hasCedi: Boolean
    storeCount: Int
    address: String
  }
  input CompanyInput {
    name: String
    nit: String
    address: String
    city: String
    phone: String
    email: String
    receiptFooter: String
  }

  input RecordInput {
    table: String!
    row: JSON!
  }

  type Mutation {
    "Crea o actualiza registros (máx. 40, atómico) con las mismas reglas de rol y LWW del sync. Devuelve los ids."
    saveRecords(changes: [RecordInput!]!): [ID!]!
    "Borrado lógico (se propaga a todos los equipos)"
    deleteRecord(table: String!, id: ID!): Boolean!
    processRequisition(id: ID!, action: String!): Requisition!
    login(email: String!, password: String!, deviceId: String): AuthPayload!
    "Código de un solo uso (90 s) para abrir la app instalada con la sesión actual"
    createHandoff: String!
    redeemHandoff(code: String!, deviceId: String): AuthPayload!
    "Auto-registro: crea una empresa nueva con su administrador (si ALLOW_SIGNUP=true)"
    signup(input: SignupInput!): AuthPayload!
    saveRole(input: RoleInput!): CustomRole!
    deleteRole(id: ID!): Boolean!
    logout: Boolean!
    changePassword(current: String!, next: String!): Boolean!
    createUser(input: UserInput!): User!
    updateUser(id: ID!, input: UserUpdate!): User!
    assignDeviceSite(id: ID!, siteId: ID): Device!
    updateCompany(input: CompanyInput!): Company!
    saveLicense(input: LicenseInput!): License!
    setLicenseStatus(id: ID!, active: Boolean!): License!
    deleteLicense(id: ID!): Boolean!
    updateWebVisitor(id: ID!, status: String, notes: String): WebVisitor!
    deleteWebVisitor(id: ID!): Boolean!
    "Envía la propuesta por correo (Resend) al prospecto y lo pasa a «Propuesta enviada». Solo plataforma."
    sendWebProposal(id: ID!, subject: String, body: String!): Boolean!
    "IA paso 1: analiza al prospecto y sugiere qué ofrecerle (con los precios que ya hayas puesto antes). Solo plataforma."
    planWebProposal(id: ID!): ProposalPlan!
    "IA paso 2: con los precios que pone una persona, redacta la propuesta. La IA no inventa precios ni hace las sumas. Solo plataforma."
    generateWebProposal(id: ID!, items: [ProposalItemInput!]!, note: String, remember: Boolean): ProposalDraft!
    createLicensedCompany(input: LicensedCompanyInput!): License!
    createPlatformUser(input: PlatformUserInput!): User!
    updatePlatformUser(id: ID!, input: PlatformUserUpdate!): User!
    "Solo super admin de plataforma: elimina empresa y datos relacionados"
    deleteCompany(id: ID!): Boolean!
    "Solo super admin de plataforma: entra a una empresa"
    switchCompany(companyId: ID!): AuthPayload!
    approveExpense(id: ID!, approve: Boolean!, notes: String): Expense!
    approveLeave(id: ID!, approve: Boolean!, notes: String): LeaveRequest!
  }
`;
