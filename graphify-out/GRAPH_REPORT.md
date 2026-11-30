# Graph Report - essenza-tienda-virtual  (2026-11-24)

## Corpus Check
- Large corpus: 909 files · ~415,327 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 4462 nodes · 16764 edges · 184 communities (139 shown, 45 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.86)
- Token cost: 153,211 input · 0 output

## Community Hubs (Navigation)
- App Shell & CrudManager
- Shipping Tariffs & Parameters
- Marketplace UI & Formatters
- Devolution Server Actions
- Devolution Detail UI
- Form Props & Modal Forms
- Suppliers
- Dialog Modals & KPI Blocks
- Coupons & Promotions
- Marketplace Payouts
- Form Sections & Geo Fields
- CMS Pages
- Personalization Profiles
- Warehouses
- Cash Registers & Sessions
- Marketplace Settings & Disputes Pages
- Payments Registration
- Recommendations
- Inventory Movements
- Section Cards & Buttons
- Consignment Documents
- Dashboard Analytics
- Lookups & Async Combobox
- DataGrid Component
- POS Payment Screen
- Invoices & Credit Notes
- Project Docs & Conventions
- Reviews Moderation
- Devolution Motives
- Refund Methods
- Return Methods
- Product Templates
- Customer Invoices
- Order Creation Flow
- Order Types & Repository
- Purchase Orders
- Marketplace Billing & Plans Grids
- Product Form & Units
- Subcategories
- Billing Resolutions
- Carriers
- Order Server Actions
- Brands
- Categories
- Units of Measurement
- Seller Invoices & PO Access
- Order & Customer Detail
- Server Fetch & Shared Types
- PQRS Customer Care
- Runtime Dependencies
- Inventory Products Search
- Product Editor Tabs
- Delivery Estimates
- Attribute Manager UI
- Product Server Actions
- Tax Rates
- Marketplace Repository & Types
- Product Attributes Domain
- Locale Layout & Navbar
- Marketplace Disputes
- Marketplace Models
- Radix UI Dependencies
- Navbar Models & Kbd
- Variant Matrix Logic
- Devolution Catalog Loading
- Auth & Token Refresh
- Smart Search Queries
- Dispatch Server Actions
- Dispatch Form UI
- Seller Accounts & Plans
- Customers Domain
- Product Attribute Editing
- Attribute Server Actions
- Notifications & Confirm
- Purchases Domain
- Warehouse Pages
- Payment Methods Actions
- Marketplace Plan & CMS Forms
- Taxonomy Shared Schemas
- Product Orders
- Login & Middleware
- Pagination & Resource Search
- Cash & Store Pages
- Payment Method Models
- Product Children
- Sales Dispatch Listing
- Online Store Setup
- Devolution Forms
- Storefront Setup Checks
- Dev Dependencies
- Billing Settings & Cash Pages
- Devolution Evidences
- Supplier Detail UI
- Shipping Costs
- Redux Language Slice
- Dispatch Products
- Product Listing Grid
- Operations Overview
- TypeScript Config
- Product Combos
- Shipping Logistics Actions
- New Product Pages
- Search Queries UI
- Carrier Pages
- Payment Method Pages
- Navbar Components
- Taxonomy Module Exports
- Variant Matrix Actions
- Invoice Pages
- Billing Settings
- Attribute Pages
- Dispatch Detail Page
- Product Detail Page
- Payment Method Form
- Dispatch Models
- Marketplace Offers
- Purchase Order Listing
- Dispatches Listing
- Cash Registers Listing
- Order Items
- Base Entities & Shared Models
- NextAuth Session Types
- Brand Listing
- Subcategory Listing
- Payments Listing
- Root Layout
- Category Listing
- Warehouse Listing
- Orders Listing
- User Form Props
- Package Scripts
- Coupon Checkbox Fields
- Error States
- Tax Rate Form
- Purchase Form
- Legacy useFetch (axios)
- Marketplace Document Route
- Loading Skeleton
- Legacy lib Types
- Next Config
- Redux Root Reducer
- Page Title Hooks
- Product View Type
- Client Interface
- User Interface
- Dependency: autoprefixer
- Dependency: next-redux-wrapper
- Dependency: postcss
- Dependency: qrcode-generator
- Dependency: @radix-ui/react-accordion
- Dependency: @radix-ui/react-alert-dialog
- Dependency: @radix-ui/react-checkbox
- Dependency: @radix-ui/react-context-menu
- Dependency: @radix-ui/react-dialog
- Dependency: @radix-ui/react-dropdown-menu
- Dependency: @radix-ui/react-hover-card
- Dependency: @radix-ui/react-menubar
- Dependency: @radix-ui/react-navigation-menu
- Dependency: @radix-ui/react-select
- Dependency: @radix-ui/react-slot
- Dependency: @radix-ui/react-tabs
- Dependency: @radix-ui/react-toggle
- Dependency: react-redux
- Dependency: redux-persist
- Dependency: swiper
- Dependency: tailwindcss
- Dependency: @tailwindcss/postcss
- Dependency: @tanstack/match-sorter-utils
- Dependency: vaul
- Dependency: yup
- Next & Vercel Logos
- NextAuth Route Handlers
- File Icon
- Globe Icon
- Window Icon

## God Nodes (most connected - your core abstractions)
1. `next-intl` - 369 edges
2. `next` - 295 edges
3. `react` - 235 edges
4. `Link` - 206 edges
5. `react-icons` - 188 edges
6. `formatNumber()` - 119 edges
7. `formatMoney()` - 117 edges
8. `SectionCard()` - 102 edges
9. `formatApiDate()` - 102 edges
10. `ServerApiError` - 98 edges

## Surprising Connections (you probably didn't know these)
- `GET /catalog/products max size=200; never load full catalog; get_product_stats` --semantically_similar_to--> `Lazy forms/dialogs via next/dynamic + FormSkeleton + useMountedOnce; server mode for unbounded lists`  [INFERRED] [semantically similar]
  server/README.md → AGENTS.md
- `OpenAPI type regeneration flow (curl /v3/api-docs, openapi-typescript@7)` --semantically_similar_to--> `Contract with draco via openapi-typescript (endpoint.json -> essenza-openapi-types.ts)`  [INFERRED] [semantically similar]
  server/README.md → AGENTS.md
- `PurchaseOrderPage()` --calls--> `PurchaseOrderDetail()`  [EXTRACTED]
  app/[locale]/inventory/purchase-orders/[id]/page.tsx → modules/inventory/purchase-order/components/purchase-order-detail.tsx
- `ConsignmentDocumentPage()` --calls--> `ConsignmentDocumentDetail()`  [EXTRACTED]
  app/[locale]/marketplace/consignment/documents/[id]/page.tsx → modules/marketplace/components/consignment-document-detail.tsx
- `DisputePage()` --calls--> `DisputeDetail()`  [EXTRACTED]
  app/[locale]/marketplace/disputes/[id]/page.tsx → modules/marketplace/components/dispute-detail.tsx

## Import Cycles
- 2-file cycle: `components/form-sections/index.tsx -> components/form-sections/modal-form.tsx -> components/form-sections/index.tsx`

## Hyperedges (group relationships)
- **centauro-ui-pro skill evaluation set** — claude_outputs_centauro_ui_pro_revision_1_coupon_modal_redesign_eval, claude_outputs_centauro_ui_pro_revision_1_inventory_movements_slow_eval, claude_outputs_centauro_ui_pro_revision_1_refund_method_like_carrier_eval, claude_outputs_centauro_ui_pro_revision_1_benchmark_results [EXTRACTED 1.00]
- **Centauro UI conventions** — agents_modal_form_pattern, agents_crudmanager, agents_notify_confirm, agents_i18n_es_en_parity, agents_rhf_zod_ontouched, agents_lazy_forms_performance [EXTRACTED 1.00]
- **Server data access layer infrastructure** — server_readme_server_fetch, server_readme_cache_tags, server_readme_domain_structure, server_readme_server_only_import, server_readme_snake_case_contract [EXTRACTED 1.00]
- **Default create-next-app placeholder assets** — public_file_file_icon, public_globe_globe_icon, public_next_nextjs_logo, public_vercel_vercel_logo, public_window_window_icon [INFERRED 0.85]

## Communities (184 total, 45 thin omitted)

### Community 0 - "App Shell & CrudManager"
Cohesion: 0.08
Nodes (74): BreakdownList(), IBreakdownItem, IBreakdownListProps, ClientCrud, CrudManager(), CrudManagerBase, CrudManagerProps, deleteOneByOne() (+66 more)

### Community 1 - "Shipping Tariffs & Parameters"
Cohesion: 0.05
Nodes (78): ShippingTariffPage(), GeoCascadeFieldsProps, toOptions(), ShippingOptionsListProps, useZoneLabel(), find(), GeoMatch, key() (+70 more)

### Community 2 - "Marketplace UI & Formatters"
Cohesion: 0.07
Nodes (76): NotFound(), formatApiDate(), formatLocalDate(), formatNumber(), plainSpaces(), StockTab(), PurchaseOrderDetail(), PurchaseOrderManager() (+68 more)

### Community 3 - "Devolution Server Actions"
Cohesion: 0.06
Nodes (68): ActionResult, approveReturnServerAction(), bulkDeleteDevolutionsServerAction(), createDevolutionDetailServerAction(), createDevolutionEvidenceServerAction(), deleteDevolutionDetailServerAction(), exportDevolutionsServerAction(), fail() (+60 more)

### Community 4 - "Devolution Detail UI"
Cohesion: 0.07
Nodes (71): deleteDevolutionEvidenceServerAction(), deleteDevolutionServerAction(), DetailHeader(), DetailLines(), DetailOverview(), TIMELINE, EvidenceList(), RefundSummary() (+63 more)

### Community 5 - "Form Props & Modal Forms"
Cohesion: 0.11
Nodes (43): IconType, SectionState, FormSection(), IconType, ModalFormFooter(), SwitchField(), FormPersonalizationProfile(), FormClient() (+35 more)

### Community 6 - "Suppliers"
Cohesion: 0.06
Nodes (62): ActionResult, bulkDeleteSuppliersServerAction(), changeSupplierStatusServerAction(), createSupplierServerAction(), deleteSupplierProductServerAction(), deleteSupplierServerAction(), exportSuppliersServerAction(), fail() (+54 more)

### Community 7 - "Dialog Modals & KPI Blocks"
Cohesion: 0.07
Nodes (56): EmptyBlock(), KpiStrip(), LazyImageProps, LazyImage(), confirm(), ROUTES, ShippingOptionsList(), dateOnly (+48 more)

### Community 8 - "Coupons & Promotions"
Cohesion: 0.06
Nodes (58): ActionResult, createCouponServerAction(), deleteCouponServerAction(), fail(), simulateCouponServerAction(), updateCouponServerAction(), CouponsPage(), CouponForm (+50 more)

### Community 9 - "Marketplace Payouts"
Cohesion: 0.07
Nodes (63): Params, PayoutBatchPage(), Dialog, DISPATCH_VARIANT, Kind, PayoutDetail(), blank(), Draft (+55 more)

### Community 10 - "Form Sections & Geo Fields"
Cohesion: 0.07
Nodes (58): ActionBar(), ChoiceCard(), FormSectionItem, SectionNav(), ToggleRow(), GeoCascadeFields(), formatTaxId(), NIT_WEIGHTS (+50 more)

### Community 11 - "CMS Pages"
Cohesion: 0.07
Nodes (49): ActionResult, createPageServerAction(), deletePageServerAction(), fail(), updatePageServerAction(), EditCmsPagePage(), Params, NewCmsPagePage() (+41 more)

### Community 12 - "Personalization Profiles"
Cohesion: 0.07
Nodes (48): ActionResult, createProfileServerAction(), deleteProfileServerAction(), fail(), updateProfileServerAction(), PersonalizationPage(), compactJson(), PersonalizationProfileForm() (+40 more)

### Community 13 - "Warehouses"
Cohesion: 0.08
Nodes (53): ActionResult, bulkDeleteWarehousesServerAction(), createWarehouseServerAction(), deleteLocationServerAction(), deleteWarehouseServerAction(), exportWarehousesServerAction(), fail(), saveLocationServerAction() (+45 more)

### Community 14 - "Cash Registers & Sessions"
Cohesion: 0.09
Nodes (56): ActionResult, addCashMovementServerAction(), closeCashSessionServerAction(), createCashRegisterServerAction(), createStoreServerAction(), deleteCashRegisterServerAction(), deleteStoreServerAction(), fail() (+48 more)

### Community 15 - "Marketplace Settings & Disputes Pages"
Cohesion: 0.06
Nodes (29): NewDisputePage(), SearchParams, EditOfferPage(), Params, NewOfferPage(), SearchParams, EditPlanPage(), Params (+21 more)

### Community 16 - "Payments Registration"
Cohesion: 0.08
Nodes (49): ActionResult, fail(), getPaymentEventsServerAction(), registerPaymentServerAction(), registerSplitPaymentServerAction(), runPaymentActionServerAction(), startCheckoutServerAction(), cashSuggestions() (+41 more)

### Community 17 - "Recommendations"
Cohesion: 0.07
Nodes (40): ActionResult, createRecommendationServerAction(), deleteRecommendationServerAction(), fail(), updateRecommendationServerAction(), RecommendationsPage(), RecommendationForm(), Result (+32 more)

### Community 18 - "Inventory Movements"
Cohesion: 0.08
Nodes (39): ActionResult, exportMovementsServerAction(), HANDLERS, registerMovementServerAction(), INVENTORY_MOVEMENT_GRID, InventoryMovementsPage(), SearchParams, distinct() (+31 more)

### Community 19 - "Section Cards & Buttons"
Cohesion: 0.10
Nodes (36): SectionCard(), StateDot(), notify, prompt(), Draft, draftOf(), ImagesTab(), EMPTY (+28 more)

### Community 20 - "Consignment Documents"
Cohesion: 0.07
Nodes (36): ConsignmentDocumentPage(), Params, ConsignmentDocumentsPage(), SearchParams, CONSIGNMENT_DOCUMENTS_GRID, CONSIGNMENT_GRID, CONSIGNMENT_MOVEMENTS_GRID, ConsignmentMovementsPage() (+28 more)

### Community 21 - "Dashboard Analytics"
Cohesion: 0.08
Nodes (40): DashboardPage(), isoDate(), settled(), EmptyState(), EmptyStateProps, Dashboard(), Delta(), formatInt() (+32 more)

### Community 22 - "Lookups & Async Combobox"
Cohesion: 0.12
Nodes (39): AsyncCombobox(), AsyncComboboxProps, ComboOption, FormAsyncCombobox(), FormAsyncComboboxProps, FormAsyncMultiCombobox(), FormAsyncMultiComboboxProps, BrandLookupField() (+31 more)

### Community 23 - "DataGrid Component"
Cohesion: 0.07
Nodes (33): BaseProps, ClientProps, compare(), GridCore(), GridUrl, readPrefs(), ServerDataGrid(), ServerProps (+25 more)

### Community 24 - "POS Payment Screen"
Cohesion: 0.09
Nodes (36): DateRangeFilter(), useMountedOnce(), PosScreenProps, OrderPayments(), OrderPaymentsProps, RegisterPaymentDialog, DialogAction, PaymentActionDialog() (+28 more)

### Community 25 - "Invoices & Credit Notes"
Cohesion: 0.08
Nodes (38): ActionResult, creditNoteServerAction(), fail(), getOrderInvoicesServerAction(), issueInvoiceServerAction(), retryInvoiceServerAction(), IssueInvoiceDialog(), BadgeVariant (+30 more)

### Community 26 - "Project Docs & Conventions"
Cohesion: 0.05
Nodes (31): centauro_essenza agent/developer guide, centauro-ui-pro skill (UI patterns), CrudManager listing component, draco backend (Spring Boot, centauro_essenza_java), Essenza admin panel (Next.js 15 + React 19 + next-intl + @repo/ui + Tailwind 4), notify / confirm from @/components/notifications (no alert/sweetalert), Contract with draco via openapi-typescript (endpoint.json -> essenza-openapi-types.ts), X-Request-Id header and (ref xxxxxxxx) on 5xx errors (+23 more)

### Community 27 - "Reviews Moderation"
Cohesion: 0.08
Nodes (35): ActionResult, deleteReviewServerAction(), moderateReviewServerAction(), ModerationDecision, ReviewsPage(), IReviewModerationProps, Rating(), ReviewModeration() (+27 more)

### Community 28 - "Devolution Motives"
Cohesion: 0.10
Nodes (32): ActionResult, createMotiveDevolutionServerAction(), deleteMotiveDevolutionServerAction(), fail(), updateMotiveDevolutionServerAction(), MotiveDevolutionPage(), EMPTY_VALUES, RegisterMotiveDevolution() (+24 more)

### Community 29 - "Refund Methods"
Cohesion: 0.10
Nodes (32): ActionResult, createRefundMethodServerAction(), deleteRefundMethodServerAction(), fail(), updateRefundMethodServerAction(), RefundMethodPage(), EMPTY_VALUES, RegisterRefundMethod() (+24 more)

### Community 30 - "Return Methods"
Cohesion: 0.10
Nodes (32): ActionResult, createReturnMethodServerAction(), deleteReturnMethodServerAction(), fail(), updateReturnMethodServerAction(), ReturnMethodPage(), EMPTY_VALUES, RegisterReturnMethod() (+24 more)

### Community 31 - "Product Templates"
Cohesion: 0.10
Nodes (30): ActionResult, createProductTemplateServerAction(), deleteProductTemplateServerAction(), fail(), updateProductTemplateServerAction(), TemplatesPage(), ProductTemplateForm(), toFormValues() (+22 more)

### Community 32 - "Customer Invoices"
Cohesion: 0.12
Nodes (25): CustomerDetailPage(), Params, CustomerInvoices(), InvoiceDocument(), InvoiceQr, InvoiceManager(), InvoiceManagerProps, InvoiceStatusBadge() (+17 more)

### Community 33 - "Order Creation Flow"
Cohesion: 0.08
Nodes (38): createFullOrderServerAction(), detailed(), lookupCustomerByDocumentServerAction(), saveOrderDetailsServerAction(), searchOrderCustomersServerAction(), DocumentLookupStatus(), idOf(), IOrderFormProps (+30 more)

### Community 34 - "Order Types & Repository"
Cohesion: 0.11
Nodes (34): ICustomerByDocument, ICustomerLookup, IOrderCreateRequest, IOrderDetailsSave, IOrderFullCreate, IOrderItemCreateRequest, IOrderItemUpdateRequest, IOrderNumbering (+26 more)

### Community 35 - "Purchase Orders"
Cohesion: 0.09
Nodes (31): EditPurchaseOrderPage(), Params, Params, PurchaseOrderPage(), NewPurchaseOrderPage(), SearchParams, PurchaseOrderForm(), toValues() (+23 more)

### Community 36 - "Marketplace Billing & Plans Grids"
Cohesion: 0.07
Nodes (23): COMMISSION_GRID, BillingPage(), SearchParams, PLAN_GRID, PlansPage(), SearchParams, SELLER_GRID, SearchParams (+15 more)

### Community 37 - "Product Form & Units"
Cohesion: 0.12
Nodes (33): EMPTY_VALUES, RegisterProduct(), toFormValues(), toPayload(), UpdateProduct(), IProduct, IProductCreateRequest, IProductUpdateRequest (+25 more)

### Community 38 - "Subcategories"
Cohesion: 0.13
Nodes (29): bulkDeleteSubcategoriesServerAction(), createSubcategoryServerAction(), deleteSubcategoryServerAction(), exportSubcategoriesServerAction(), fail(), missingCategory(), SubcategoryFormValues, updateSubcategoryServerAction() (+21 more)

### Community 39 - "Billing Resolutions"
Cohesion: 0.10
Nodes (28): ActionResult, createResolutionServerAction(), deleteResolutionServerAction(), fail(), updateResolutionServerAction(), ResolutionsPage(), ResolutionForm(), BILLING_ENVIRONMENTS (+20 more)

### Community 40 - "Carriers"
Cohesion: 0.11
Nodes (28): ActionResult, createCarrierServerAction(), deleteCarrierServerAction(), fail(), updateCarrierServerAction(), ICarrierManagerProps, EMPTY_VALUES, RegisterCarrier() (+20 more)

### Community 41 - "Order Server Actions"
Cohesion: 0.11
Nodes (38): ActionResult, addOrderNoteServerAction(), bulkDeleteOrdersServerAction(), bulkOrderStatusServerAction(), changeOrderStatusServerAction(), createOrderServerAction(), deleteOrderItemServerAction(), deleteOrderServerAction() (+30 more)

### Community 42 - "Brands"
Cohesion: 0.13
Nodes (28): BrandFormValues, bulkDeleteBrandsServerAction(), createBrandServerAction(), deleteBrandServerAction(), exportBrandsServerAction(), fail(), updateBrandServerAction(), IBrand (+20 more)

### Community 43 - "Categories"
Cohesion: 0.13
Nodes (28): bulkDeleteCategoriesServerAction(), CategoryFormValues, createCategoryServerAction(), deleteCategoryServerAction(), exportCategoriesServerAction(), fail(), updateCategoryServerAction(), ICategory (+20 more)

### Community 44 - "Units of Measurement"
Cohesion: 0.12
Nodes (28): ActionResult, createUnitServerAction(), deleteUnitServerAction(), fail(), updateUnitServerAction(), toFormValues(), UnitForm(), IUnitMeasurement (+20 more)

### Community 45 - "Seller Invoices & PO Access"
Cohesion: 0.09
Nodes (21): lastClosedMonth(), SearchParams, SellerInvoicesPage(), OFFER_GRID, OfferDetailPage(), Params, OffersPage(), SearchParams (+13 more)

### Community 46 - "Order & Customer Detail"
Cohesion: 0.11
Nodes (27): CUSTOMERS_HREF, IOrderDetailProps, OrderItemForm, PAYMENT_VARIANT, RESERVATION_VARIANT, IOrderManagerProps, PAYMENT_TONE, OrderStatusBadge() (+19 more)

### Community 47 - "Server Fetch & Shared Types"
Cohesion: 0.09
Nodes (23): ActionResult, NO_CACHE, seller_invoices_repository, SellerInvoiceConceptDto, SellerInvoiceIssueResultDto, SellerInvoicePreviewDto, SellerInvoiceRefDto, SellerPeriodDto (+15 more)

### Community 48 - "PQRS Customer Care"
Cohesion: 0.10
Nodes (28): ALLOWED_TYPES, GET(), Params, PqrsDetailPage(), PQRS_FILES, PQRS_STATUS_FILTERS, PQRS_STATUSES, PQRS_TYPES (+20 more)

### Community 49 - "Runtime Dependencies"
Cohesion: 0.06
Nodes (35): dependencies, classnames@^2.5.1, @faker-js/faker@^9.4.0, @hookform/resolvers@^4.0.0, lodash@^4.17.21, next@^15.2.1, next-intl@^3.26.3, @radix-ui/react-aspect-ratio@1.1.1 (+27 more)

### Community 50 - "Inventory Products Search"
Cohesion: 0.12
Nodes (26): ActionResult, search_products_action(), list_product_skus, list_products, search_products, products_repository, products_bulk, products_resource (+18 more)

### Community 51 - "Product Editor Tabs"
Cohesion: 0.11
Nodes (27): EditorTabItem, IconType, ProductEditorLayout(), ProductEditorLayoutProps, EDITOR_TABS, EditorTab, IComboItem, INamedItem (+19 more)

### Community 52 - "Delivery Estimates"
Cohesion: 0.11
Nodes (22): ActionResult, deleteDeliveryEstimateServerAction(), fail(), DeliveryEstimatesPage(), DeliveryEstimateManager(), formatDate(), IDeliveryEstimateManagerProps, IDeliveryCarrier (+14 more)

### Community 53 - "Attribute Manager UI"
Cohesion: 0.14
Nodes (27): IAttributeManagerProps, ATTRIBUTES_HREF, EMPTY_VALUES, RegisterAttribute(), toFormValues(), toPayload(), UpdateAttribute(), ATTRIBUTE_DATA_TYPES (+19 more)

### Community 54 - "Product Server Actions"
Cohesion: 0.14
Nodes (31): bulkDeleteProductsServerAction(), bulkSetAvailabilityServerAction(), createComboItemServerAction(), createProductServerAction(), createVariantServerAction(), deleteComboItemServerAction(), deleteProductServerAction(), deleteVariantServerAction() (+23 more)

### Community 55 - "Tax Rates"
Cohesion: 0.13
Nodes (22): ActionResult, createTaxRateServerAction(), deleteTaxRateServerAction(), fail(), updateTaxRateServerAction(), TaxRatesPage(), TaxRateForm(), TaxRateForm (+14 more)

### Community 56 - "Marketplace Repository & Types"
Cohesion: 0.11
Nodes (30): IBillingManagerProps, IOfferManagerProps, NO_CACHE, AdjustmentRequest, AssignmentDto, AssignPlanRequest, BillingSummaryDto, CatalogSkuDto (+22 more)

### Community 57 - "Product Attributes Domain"
Cohesion: 0.12
Nodes (19): ActionResult, get_product_attributes, product_attributes_repository, AttributeValueDto, ProductAttributesDto, SaveProductAttributesDto, VariantAttributesDto, stock_repository (+11 more)

### Community 58 - "Locale Layout & Navbar"
Cohesion: 0.11
Nodes (14): LocaleLayout(), Footer(), SECTIONS, Layout(), SinAuth(), useModKey(), useSidebarCollapsed(), BrandMark() (+6 more)

### Community 59 - "Marketplace Disputes"
Cohesion: 0.12
Nodes (24): DisputePage(), Params, DISPUTE_FILTERS, DISPUTE_REASONS, DISPUTE_RESOLUTIONS, DISPUTE_STATUSES, ActionResult, cancel_dispute_action() (+16 more)

### Community 60 - "Marketplace Models"
Cohesion: 0.07
Nodes (28): ISellerManagerProps, ACCRUAL_EVENTS, COMMISSION_BASES, DOCUMENT_KINDS, FEE_BILLINGS, IAssignment, IPlanTerms, ISellerContact (+20 more)

### Community 61 - "Radix UI Dependencies"
Cohesion: 0.07
Nodes (28): class-variance-authority@^0.7.1, @radix-ui/react-collapsible@1.1.2, @radix-ui/react-label@2.1.1, @radix-ui/react-progress@1.1.1, @radix-ui/react-radio-group@1.2.2, @radix-ui/react-scroll-area@1.2.2, @radix-ui/react-separator@1.1.1, @radix-ui/react-slider@1.2.2 (+20 more)

### Community 62 - "Navbar Models & Kbd"
Cohesion: 0.13
Nodes (16): groupByContext(), NavSearch(), NavSearchProps, NAV_ACTIONS, NAV_SECTIONS, useHotkey(), useNavSearchItems(), NavAction (+8 more)

### Community 63 - "Variant Matrix Logic"
Cohesion: 0.15
Nodes (24): createAxisOptionServerAction(), saveVariantMatrixServerAction(), abbreviation(), adjustPrice(), BARCODE, clean(), Combination, combinationsOf() (+16 more)

### Community 64 - "Devolution Catalog Loading"
Cohesion: 0.14
Nodes (20): load_devolution_catalogs(), DevolutionDetailPage(), Params, generateMetadata(), OrderDetailPage(), Params, OrderPrintPage(), Params (+12 more)

### Community 65 - "Auth & Token Refresh"
Cohesion: 0.12
Nodes (18): ClaimsContexto, claimsDe(), conTokensDeContexto(), globalRenovaciones, handlers, ISSUER, OIDC_HABILITADO, OIDC_PROVIDER_ID (+10 more)

### Community 66 - "Smart Search Queries"
Cohesion: 0.14
Nodes (18): ActionResult, deleteSearchQueryServerAction(), ActionResult, create_search_query_action(), delete_search_query_action(), handle_error(), revalidate_search_queries(), update_search_query_action() (+10 more)

### Community 67 - "Dispatch Server Actions"
Cohesion: 0.15
Nodes (24): ActionResult, addDispatchLineServerAction(), addTrackingServerAction(), bulkDeleteDispatchesServerAction(), deleteDispatchLineServerAction(), deleteDispatchServerAction(), deleteTrackingServerAction(), exportDispatchesServerAction() (+16 more)

### Community 68 - "Dispatch Form UI"
Cohesion: 0.15
Nodes (21): createDispatchServerAction(), updateDispatchServerAction(), DispatchDetail(), UpdateDispatch, RegisterDispatch(), Result, toFormValues(), UpdateDispatch() (+13 more)

### Community 69 - "Seller Accounts & Plans"
Cohesion: 0.15
Nodes (24): AssignModal(), nextCycle(), accrue_due_action(), ActionResult, adjust_seller_account_action(), assign_plan_action(), assignable_plans_action(), cancel_assignment_action() (+16 more)

### Community 70 - "Customers Domain"
Cohesion: 0.13
Nodes (21): ICustomerDetailProps, handle_error(), ActionResult, create_customer_action(), import_customers_action(), run(), update_customer_action(), customers_repository (+13 more)

### Community 71 - "Product Attribute Editing"
Cohesion: 0.14
Nodes (20): getProductAttributesServerAction(), listAttributesServerAction(), saveProductAttributesServerAction(), draftFrom(), hasValue(), IProductAttributesEditorProps, normalize(), ProductAttributesEditor() (+12 more)

### Community 72 - "Attribute Server Actions"
Cohesion: 0.19
Nodes (18): ActionResult, createAttributeServerAction(), deleteAttributeServerAction(), fail(), updateAttributeServerAction(), ActionResult, create_attribute_action(), delete_attribute_action() (+10 more)

### Community 73 - "Notifications & Confirm"
Cohesion: 0.11
Nodes (11): EMPTY_TOASTS, NotificationHost(), Toast(), TONE_STYLES, ConfirmRequest, confirmStore, dismissToast(), Listener (+3 more)

### Community 74 - "Purchases Domain"
Cohesion: 0.18
Nodes (20): OWN_SELLER, ActionResult, create_purchase_action(), run(), sku_options_action(), NO_CACHE, purchases_repository, CreatePurchaseRequest (+12 more)

### Community 75 - "Warehouse Pages"
Cohesion: 0.17
Nodes (15): EditWarehousePage(), Params, first(), Params, SearchParams, WarehouseDetailPage(), NewWarehousePage(), WarehouseEditor() (+7 more)

### Community 76 - "Payment Methods Actions"
Cohesion: 0.19
Nodes (17): ActionResult, createPaymentMethodServerAction(), deletePaymentMethodServerAction(), fail(), updatePaymentMethodServerAction(), ActionResult, create_payment_method_action(), delete_payment_method_action() (+9 more)

### Community 77 - "Marketplace Plan & CMS Forms"
Cohesion: 0.15
Nodes (19): Segmented(), slugify(), Counter(), FormCmsPage(), num(), PlanForm(), toValues(), SellerForm() (+11 more)

### Community 78 - "Taxonomy Shared Schemas"
Cohesion: 0.17
Nodes (15): validationBrand(), validationCategory(), TaxonomyActions, TaxonomyFormValues, TaxonomyItem, TAXONOMY_LIMITS, validationTaxonomy(), buildTaxonomyStats() (+7 more)

### Community 79 - "Product Orders"
Cohesion: 0.16
Nodes (17): ActionResult, create_product_order_action(), delete_product_order_action(), handle_error(), revalidate_product_orders(), update_product_order_action(), get_product_order_by_id, list_product_orders (+9 more)

### Community 80 - "Login & Middleware"
Cohesion: 0.15
Nodes (16): LoginPage(), config, intl, RUTAS_PUBLICAS, AuthShell(), AvisoSesionVencida(), Marca(), PUNTOS (+8 more)

### Community 81 - "Pagination & Resource Search"
Cohesion: 0.20
Nodes (17): DISPUTE_GRID, DisputesPage(), SearchParams, search(), collect_all_pages(), InMemoryOptions, is_missing_endpoint(), paginate_in_memory() (+9 more)

### Community 82 - "Cash & Store Pages"
Cohesion: 0.20
Nodes (12): NewCashRegisterPage(), EditStorePage(), Params, NewStorePage(), StoresPage(), StoreManager(), CashRegisterEditor(), Shell() (+4 more)

### Community 83 - "Payment Method Models"
Cohesion: 0.19
Nodes (19): GATEWAY_PROVIDERS, GatewayProvider, IPaymentMethodSaveRequest, KIND_CHANNELS, KINDS_WITH_CHANGE, kindsFor(), PAYMENT_CHANNELS, PAYMENT_KINDS (+11 more)

### Community 84 - "Product Children"
Cohesion: 0.20
Nodes (16): ActionResult, bulk_delete_product_children_action(), create_product_child_action(), delete_product_child_action(), handle_error(), revalidate_product_child_tags(), update_product_child_action(), get_product_child_by_id (+8 more)

### Community 85 - "Sales Dispatch Listing"
Cohesion: 0.14
Nodes (13): DISPATCH_GRID, DispatchPage(), SearchParams, IDispatchManagerProps, DISPATCH_HREF, DISPATCH_VIEWS, ActionResult, dispatch_repository (+5 more)

### Community 86 - "Online Store Setup"
Cohesion: 0.16
Nodes (13): ActionResult, testGatewayConnectionServerAction(), OnlineStorePage(), ActionResult, PROVIDERS, test_gateway_connection_action(), get_storefront_setup, storefront_setup_repository (+5 more)

### Community 87 - "Devolution Forms"
Cohesion: 0.15
Nodes (20): DevolutionDetailForm(), EvidenceForm(), idToString(), Result, UpdateDevolution(), useFeedback(), nowLocalDateTime(), IDevolutionDetail (+12 more)

### Community 88 - "Storefront Setup Checks"
Cohesion: 0.17
Nodes (18): IGatewayConnectionTest, ISetupCheck, ISetupGateway, ISetupMethod, isKnownProvider(), isSetupCheckCode(), IStorefrontSetup, SETUP_CHECK_CODES (+10 more)

### Community 89 - "Dev Dependencies"
Cohesion: 0.10
Nodes (21): devDependencies, eslint@^9.22.0, @repo/eslint-config@workspace:*, @repo/prettier@workspace:*, @repo/typescript-config@workspace:*, tw-animate-css@1.3.3, @types/lodash@^4.17.15, @types/node@^22.13.9 (+13 more)

### Community 90 - "Billing Settings & Cash Pages"
Cohesion: 0.18
Nodes (12): BillingSettingsPage(), EditCashRegisterPage(), Params, PosPage(), SearchParams, Params, PurchaseDetailPage(), PurchaseCheckout() (+4 more)

### Community 91 - "Devolution Evidences"
Cohesion: 0.19
Nodes (14): ActionResult, delete_order_devolution_evidence_action(), handle_error(), revalidate_order_devolution_evidence_tags(), update_order_devolution_evidence_action(), get_order_devolution_evidence_by_id, list_order_devolution_evidences, order_devolution_evidences_repository (+6 more)

### Community 92 - "Supplier Detail UI"
Cohesion: 0.24
Nodes (13): Card(), Row(), SupplierDetail(), ISupplierManagerProps, SupplierStatusBadge(), VARIANT, useSupplierStatus(), isSupplierStatus() (+5 more)

### Community 93 - "Shipping Costs"
Cohesion: 0.21
Nodes (12): ActionResult, create_shipping_cost_action(), delete_shipping_cost_action(), handle_error(), update_shipping_cost_action(), get_shipping_cost_by_id, shipping_costs_repository, CreateShippingCostDto (+4 more)

### Community 94 - "Redux Language Slice"
Cohesion: 0.14
Nodes (12): @reduxjs/toolkit@^2.2.7, @reduxjs/toolkit, ILanguageState, languageSlice, initialState, APP, CART, FAVORITE (+4 more)

### Community 95 - "Dispatch Products"
Cohesion: 0.27
Nodes (10): ActionResult, dispatch_products_repository, dispatch_products_resource, CreateDispatchProductDto, DeleteDispatchProductPayload, DispatchProductDto, UpdateDispatchProductDto, UpdateDispatchProductPayload (+2 more)

### Community 96 - "Product Listing Grid"
Cohesion: 0.18
Nodes (12): PRODUCT_GRID, named(), ProductPage(), SearchParams, formatMoney(), margin(), ProductManager(), toLookup() (+4 more)

### Community 97 - "Operations Overview"
Cohesion: 0.17
Nodes (10): dynamic, OperationsPage(), ALERT_HREF, MONEY_ALERTS, operations_repository, AlertDto, AlertItemDto, AlertRefType (+2 more)

### Community 98 - "TypeScript Config"
Cohesion: 0.12
Nodes (15): @repo/typescript-config/nextjs.json, compilerOptions, baseUrl, paths, plugins, exclude, extends, include (+7 more)

### Community 99 - "Product Combos"
Cohesion: 0.23
Nodes (10): ActionResult, get_product_combo_by_id, list_product_combos, product_combos_repository, CreateProductComboDto, DeleteProductComboPayload, ProductComboDto, UpdateProductComboDto (+2 more)

### Community 100 - "Shipping Logistics Actions"
Cohesion: 0.24
Nodes (12): ActionResult, shipping_logistics_repository, CreateDispatchDetailDto, CreateTrackingDto, DispatchDetailDto, TrackingDto, UpdateDispatchDetailDto, UpdateDispatchDetailPayload (+4 more)

### Community 101 - "New Product Pages"
Cohesion: 0.20
Nodes (7): NewProductPage(), NewAttributePage(), UnitMeasurementPage(), ProductCreate(), UnitForm, UnitMeasurementManager(), list_units

### Community 102 - "Search Queries UI"
Cohesion: 0.24
Nodes (10): SearchQueriesPage(), aggregateTerms(), normalizeTerm(), queryDate(), withinDays(), formatDateTime(), SearchQueryManager(), ISearchQuery (+2 more)

### Community 103 - "Carrier Pages"
Cohesion: 0.22
Nodes (7): CarrierPage(), load_order_catalogs(), EditOrderPage(), Params, NewOrderPage(), OrderEditor(), list_carriers

### Community 104 - "Payment Method Pages"
Cohesion: 0.22
Nodes (8): Params, parseId(), PaymentMethodEditorPage(), NewPaymentMethodPage(), PaymentMethodsPage(), PaymentMethodCreate(), get_payment_method_by_id, list_gateway_providers

### Community 105 - "Navbar Components"
Cohesion: 0.22
Nodes (7): CollapsedEntry(), ExpandedEntry(), NavTree(), NavTreeProps, activeEntryKey(), entryIsActive(), isActive()

### Community 106 - "Taxonomy Module Exports"
Cohesion: 0.21
Nodes (9): brandActions, FormBrand(), categoryActions, FormCategory(), Counter(), FormTaxonomy(), TaxonomyFormScene, subcategoryActions (+1 more)

### Community 107 - "Variant Matrix Actions"
Cohesion: 0.27
Nodes (11): ActionResult, create_axis_option_action(), handle_error(), revalidate(), save_variant_matrix_action(), variant_matrix_repository, CreateAxisOptionDto, SaveVariantMatrixDto (+3 more)

### Community 108 - "Invoice Pages"
Cohesion: 0.22
Nodes (8): INVOICE_GRID, InvoiceDetailPage(), Params, InvoicesPage(), SearchParams, get_invoice, search_invoices, summarize_invoices

### Community 109 - "Billing Settings"
Cohesion: 0.30
Nodes (9): ActionResult, fail(), updateBillingSettingsServerAction(), ActionResult, handle_error(), update_billing_settings_action(), billing_settings_repository, BillingSettingsDto (+1 more)

### Community 110 - "Attribute Pages"
Cohesion: 0.24
Nodes (9): AttributeEditorPage(), notFoundOr(), Params, parseId(), AttributesPage(), AttributeManager(), get_attribute_by_id, get_attribute_usage (+1 more)

### Community 111 - "Dispatch Detail Page"
Cohesion: 0.22
Nodes (11): DispatchDetailPage(), line_names(), Params, shipmentOf(), get_dispatch_product_by_id, get_dispatch_detail_by_id, get_tracking_by_id, list_dispatch_details (+3 more)

### Community 112 - "Product Detail Page"
Cohesion: 0.27
Nodes (10): Params, parseId(), ProductEditorPage(), get_variant_matrix, list_variants_of_product, list_items_of_combo, get_product_by_id, list_product_images (+2 more)

### Community 113 - "Payment Method Form"
Cohesion: 0.32
Nodes (11): EMPTY_VALUES, PAYMENT_METHODS_HREF, RegisterPaymentMethod(), toFormValues(), toPayload(), UpdatePaymentMethod(), IGatewayProvider, isGatewayProvider() (+3 more)

### Community 114 - "Dispatch Models"
Cohesion: 0.26
Nodes (11): IDispatchDetailProps, IDispatchManagerProps, IDispatch, IDispatchCarrier, IDispatchCreateRequest, IDispatchLine, IDispatchOrder, IDispatchOrderLine (+3 more)

### Community 115 - "Marketplace Offers"
Cohesion: 0.24
Nodes (11): OfferForm(), toValues(), OFFER_CONDITIONS, pick(), PLAN_CURRENCIES, validationOffer(), create_offer_action(), lookup_sellers_action() (+3 more)

### Community 116 - "Purchase Order Listing"
Cohesion: 0.24
Nodes (6): purchase_access(), PURCHASE_ORDER_GRID, PurchaseOrdersPage(), SearchParams, PurchaseSuggestionsPage(), SearchParams

### Community 117 - "Dispatches Listing"
Cohesion: 0.27
Nodes (8): DispatchesPage(), SearchParams, DispatchManager(), RegisterDispatch, UpdateDispatch, list_orders, list_dispatch_products, search_dispatch_products

### Community 118 - "Cash Registers Listing"
Cohesion: 0.29
Nodes (5): CashRegistersPage(), CashSessionPage(), Params, get_cash_session, search_cash_sessions

### Community 119 - "Order Items"
Cohesion: 0.33
Nodes (8): createOrderItemServerAction(), updateOrderItemServerAction(), ItemFormValues, OrderItemForm(), useFeedback(), computeItemAmounts(), FormOrderItem(), validationOrderItem()

### Community 120 - "Base Entities & Shared Models"
Cohesion: 0.38
Nodes (5): IBaseEntity, IBrand, ICategory, IPetitionPqrs, ISubcategory

### Community 121 - "NextAuth Session Types"
Cohesion: 0.20
Nodes (7): next-auth@^5.0.0-beta.25, next-auth, next-auth, next-auth/jwt, JWT, Session, User

### Community 122 - "Brand Listing"
Cohesion: 0.33
Nodes (6): BRAND_GRID, BrandPage(), SearchParams, BrandManager(), list_brands, search_brands

### Community 123 - "Subcategory Listing"
Cohesion: 0.33
Nodes (6): SUBCATEGORY_GRID, SearchParams, SubcategoryPage(), SubcategoryManager(), list_subcategories, search_subcategories

### Community 124 - "Payments Listing"
Cohesion: 0.36
Nodes (5): PAYMENT_GRID, PaymentsPage(), SearchParams, search_payments, summarize_payments

### Community 125 - "Root Layout"
Cohesion: 0.25
Nodes (5): geistMono, geistSans, metadata, Props, viewport

### Community 126 - "Category Listing"
Cohesion: 0.36
Nodes (5): CATEGORY_GRID, CategoryPage(), SearchParams, CategoryManager(), search_categories

### Community 127 - "Warehouse Listing"
Cohesion: 0.36
Nodes (5): WAREHOUSE_GRID, SearchParams, WarehousePage(), get_warehouse_stats, search_warehouses

### Community 128 - "Orders Listing"
Cohesion: 0.36
Nodes (5): ORDER_GRID, OrdersPage(), SearchParams, get_order_summary, search_orders

### Community 129 - "User Form Props"
Cohesion: 0.36
Nodes (5): EMPTY_VALUES, RegisterUser(), validation(), ClientFormOptions, validationClient()

### Community 130 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, check-types, dev, lint, openapi:types, start

### Community 131 - "Coupon Checkbox Fields"
Cohesion: 0.47
Nodes (3): CouponRulesSection(), overlap(), toItems()

### Community 132 - "Error States"
Cohesion: 0.60
Nodes (3): SectionError(), ErrorState(), ErrorStateProps

### Community 133 - "Tax Rate Form"
Cohesion: 0.70
Nodes (3): TAX_KINDS, TaxRateFormValues, validationTaxRate()

### Community 134 - "Purchase Form"
Cohesion: 0.60
Nodes (3): EMPTY_LINE, PurchaseFormValues, validationPurchase()

### Community 135 - "Legacy useFetch (axios)"
Cohesion: 0.40
Nodes (3): axios@^1.8.4, axios, useFetch()

### Community 136 - "Marketplace Document Route"
Cohesion: 0.50
Nodes (3): ALLOWED_TYPES, GET(), marketplace_repository

### Community 139 - "Legacy lib Types"
Cohesion: 0.50
Nodes (3): OrderItem, PurchaseOrder, Supplier

### Community 141 - "Redux Root Reducer"
Cohesion: 0.50
Nodes (3): redux@^5.0.1, redux, rootReducers

## Ambiguous Edges - Review These
- `pnpm as sole package manager` → `Default create-next-app README`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to

## Knowledge Gaps
- **18 isolated node(s):** `@repo/typescript-config/nextjs.json`, `{ GET, POST }`, `notify / confirm from @/components/notifications (no alert/sweetalert)`, `X-Request-Id header and (ref xxxxxxxx) on 5xx errors`, `next/font with Geist` (+13 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 845 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `App Shell & CrudManager` to `Shipping Tariffs & Parameters`, `Marketplace UI & Formatters`, `Devolution Server Actions`, `Devolution Detail UI`, `Form Props & Modal Forms`, `Suppliers`, `Dialog Modals & KPI Blocks`, `Coupons & Promotions`, `Marketplace Payouts`, `Form Sections & Geo Fields`, `CMS Pages`, `Personalization Profiles`, `Warehouses`, `Cash Registers & Sessions`, `Marketplace Settings & Disputes Pages`, `Payments Registration`, `Recommendations`, `Inventory Movements`, `Section Cards & Buttons`, `Consignment Documents`, `Dashboard Analytics`, `Lookups & Async Combobox`, `DataGrid Component`, `POS Payment Screen`, `Invoices & Credit Notes`, `Reviews Moderation`, `Devolution Motives`, `Refund Methods`, `Return Methods`, `Product Templates`, `Customer Invoices`, `Order Creation Flow`, `Order Types & Repository`, `Purchase Orders`, `Marketplace Billing & Plans Grids`, `Product Form & Units`, `Subcategories`, `Billing Resolutions`, `Carriers`, `Brands`, `Categories`, `Units of Measurement`, `Seller Invoices & PO Access`, `Order & Customer Detail`, `Server Fetch & Shared Types`, `PQRS Customer Care`, `Runtime Dependencies`, `Inventory Products Search`, `Product Editor Tabs`, `Delivery Estimates`, `Attribute Manager UI`, `Tax Rates`, `Product Attributes Domain`, `Locale Layout & Navbar`, `Marketplace Disputes`, `Radix UI Dependencies`, `Variant Matrix Logic`, `Devolution Catalog Loading`, `Auth & Token Refresh`, `Smart Search Queries`, `Dispatch Form UI`, `Seller Accounts & Plans`, `Customers Domain`, `Product Attribute Editing`, `Attribute Server Actions`, `Purchases Domain`, `Warehouse Pages`, `Payment Methods Actions`, `Marketplace Plan & CMS Forms`, `Product Orders`, `Login & Middleware`, `Pagination & Resource Search`, `Cash & Store Pages`, `Product Children`, `Sales Dispatch Listing`, `Online Store Setup`, `Devolution Forms`, `Storefront Setup Checks`, `Billing Settings & Cash Pages`, `Devolution Evidences`, `Supplier Detail UI`, `Shipping Costs`, `Dispatch Products`, `Product Listing Grid`, `Operations Overview`, `Product Combos`, `Shipping Logistics Actions`, `New Product Pages`, `Search Queries UI`, `Carrier Pages`, `Payment Method Pages`, `Variant Matrix Actions`, `Invoice Pages`, `Billing Settings`, `Attribute Pages`, `Dispatch Detail Page`, `Product Detail Page`, `Payment Method Form`, `Marketplace Offers`, `Purchase Order Listing`, `Dispatches Listing`, `Cash Registers Listing`, `Order Items`, `Brand Listing`, `Subcategory Listing`, `Payments Listing`, `Root Layout`, `Category Listing`, `Warehouse Listing`, `Orders Listing`, `Tax Rate Form`, `Purchase Form`, `Marketplace Document Route`, `Next Config`?**
  _High betweenness centrality (0.265) - this node is a cross-community bridge._
- **What connects `@repo/typescript-config/nextjs.json`, `{ GET, POST }`, `notify / confirm from @/components/notifications (no alert/sweetalert)` to the rest of the system?**
  _18 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Shell & CrudManager` be split into smaller, more focused modules?**
  _Cohesion score 0.0752258064516129 - nodes in this community are weakly interconnected._
- **Why does `next-intl` connect `Customer Invoices` to `App Shell & CrudManager`, `Shipping Tariffs & Parameters`, `Marketplace UI & Formatters`, `Devolution Server Actions`, `Devolution Detail UI`, `Form Props & Modal Forms`, `Suppliers`, `Dialog Modals & KPI Blocks`, `Coupons & Promotions`, `Marketplace Payouts`, `Form Sections & Geo Fields`, `CMS Pages`, `Personalization Profiles`, `Warehouses`, `Marketplace Settings & Disputes Pages`, `Recommendations`, `Inventory Movements`, `Section Cards & Buttons`, `Consignment Documents`, `Dashboard Analytics`, `Lookups & Async Combobox`, `DataGrid Component`, `POS Payment Screen`, `Invoices & Credit Notes`, `Reviews Moderation`, `Devolution Motives`, `Refund Methods`, `Return Methods`, `Product Templates`, `Order Creation Flow`, `Purchase Orders`, `Marketplace Billing & Plans Grids`, `Product Form & Units`, `Billing Resolutions`, `Carriers`, `Units of Measurement`, `Seller Invoices & PO Access`, `Order & Customer Detail`, `PQRS Customer Care`, `Runtime Dependencies`, `Product Editor Tabs`, `Delivery Estimates`, `Attribute Manager UI`, `Tax Rates`, `Locale Layout & Navbar`, `Marketplace Disputes`, `Radix UI Dependencies`, `Navbar Models & Kbd`, `Variant Matrix Logic`, `Devolution Catalog Loading`, `Auth & Token Refresh`, `Dispatch Form UI`, `Product Attribute Editing`, `Notifications & Confirm`, `Warehouse Pages`, `Marketplace Plan & CMS Forms`, `Taxonomy Shared Schemas`, `Login & Middleware`, `Pagination & Resource Search`, `Cash & Store Pages`, `Payment Method Models`, `Sales Dispatch Listing`, `Online Store Setup`, `Devolution Forms`, `Storefront Setup Checks`, `Billing Settings & Cash Pages`, `Supplier Detail UI`, `Product Listing Grid`, `Operations Overview`, `New Product Pages`, `Search Queries UI`, `Carrier Pages`, `Payment Method Pages`, `Navbar Components`, `Invoice Pages`, `Attribute Pages`, `Dispatch Detail Page`, `Product Detail Page`, `Payment Method Form`, `Marketplace Offers`, `Purchase Order Listing`, `Dispatches Listing`, `Cash Registers Listing`, `Order Items`, `Brand Listing`, `Subcategory Listing`, `Payments Listing`, `Root Layout`, `Category Listing`, `Warehouse Listing`, `Orders Listing`, `User Form Props`, `Coupon Checkbox Fields`, `Tax Rate Form`, `Purchase Form`, `Next Config`, `Page Title Hooks`, `User Schema`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `Shipping Tariffs & Parameters` be split into smaller, more focused modules?**
  _Cohesion score 0.051446321102698506 - nodes in this community are weakly interconnected._
- **Why does `react` connect `App Shell & CrudManager` to `Shipping Tariffs & Parameters`, `Marketplace UI & Formatters`, `Devolution Server Actions`, `Devolution Detail UI`, `Form Props & Modal Forms`, `Suppliers`, `Dialog Modals & KPI Blocks`, `Coupons & Promotions`, `Marketplace Payouts`, `Form Sections & Geo Fields`, `CMS Pages`, `Personalization Profiles`, `Warehouses`, `Marketplace Settings & Disputes Pages`, `Recommendations`, `Inventory Movements`, `Section Cards & Buttons`, `Dashboard Analytics`, `Lookups & Async Combobox`, `DataGrid Component`, `POS Payment Screen`, `Reviews Moderation`, `Devolution Motives`, `Refund Methods`, `Return Methods`, `Product Templates`, `Customer Invoices`, `Order Creation Flow`, `Order Types & Repository`, `Product Form & Units`, `Subcategories`, `Billing Resolutions`, `Carriers`, `Brands`, `Categories`, `Units of Measurement`, `Seller Invoices & PO Access`, `Order & Customer Detail`, `Runtime Dependencies`, `Inventory Products Search`, `Product Editor Tabs`, `Delivery Estimates`, `Attribute Manager UI`, `Tax Rates`, `Product Attributes Domain`, `Locale Layout & Navbar`, `Radix UI Dependencies`, `Navbar Models & Kbd`, `Variant Matrix Logic`, `Auth & Token Refresh`, `Smart Search Queries`, `Product Attribute Editing`, `Notifications & Confirm`, `Warehouse Pages`, `Marketplace Plan & CMS Forms`, `Product Orders`, `Login & Middleware`, `Payment Method Models`, `Product Children`, `Online Store Setup`, `Storefront Setup Checks`, `Billing Settings & Cash Pages`, `Devolution Evidences`, `Supplier Detail UI`, `Shipping Costs`, `Dispatch Products`, `Product Combos`, `Navbar Components`, `Invoice Pages`, `Attribute Pages`, `Dispatch Detail Page`, `Product Detail Page`, `Payment Method Form`, `Marketplace Offers`, `Cash Registers Listing`, `NextAuth Session Types`, `Payments Listing`, `Root Layout`, `Coupon Checkbox Fields`, `Error States`, `Purchase Form`, `Legacy useFetch (axios)`, `Page Title Hooks`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `pnpm as sole package manager` and `Default create-next-app README`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._