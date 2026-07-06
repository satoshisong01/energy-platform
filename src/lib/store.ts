import { create } from 'zustand';
import { supabase } from './supabase';

// ... (RoofArea, MonthlyData 등 기존 타입 정의 유지) ...

export type RoofArea = {
  id: string;
  name: string;
  valueM2: number;
};

export type MonthlyData = {
  month: number;
  year?: number;
  usageKwh: number;
  selfConsumption: number;
  totalBill: number;
  baseBill: number;
  peakKw: number;
  solarGeneration: number;
};

export type ModuleTier = 'PREMIUM' | 'STANDARD' | 'ECONOMY';
export type BusinessModel = 'KEPCO' | 'RE100' | 'REC5';

export interface FinancialSettings {
  rps: {
    loanRatio: number;
    equityRatio: number;
    interestRate: number;
    gracePeriod: number;
    repaymentPeriod: number;
  };
  factoring: {
    loanRatio: number;
    interestRate: number;
    gracePeriod: number;
    repaymentPeriod: number;
  };
}

export type SystemConfig = {
  solar_radiation: number;
  solar_panel_wattage: number;
  solar_capacity_factor: number;
  price_solar_premium: number;
  price_solar_standard: number;
  price_solar_economy: number;
  price_ec_unit: number;
  price_tractor: number;
  price_platform: number;
  price_labor_ec: number;
  unit_price_kepco: number;
  unit_price_savings: number;
  unit_price_ec_1_5: number;
  unit_price_ec_5_0: number;
  unit_price_ec_self: number;
  loan_rate_rps: number;
  loan_rate_factoring: number;
  rental_price_per_kw: number;
  subscription_price_per_kw: number;
  sub_price_self: number;
  sub_price_surplus: number;
  price_hydrogen_per_mw: number; // 수소발전 1MW당 투자비 (단위: 억원)
  hydrogen_price_normal: number; // 일반수소 발전 판매단가 (원/kWh, 기본 250)
  hydrogen_price_clean: number; // 청정수소 발전 판매단가 (원/kWh, 기본 450)
  hydrogen_material_cost: number; // 수소발전 재료비 단가 (원/kWh, 기본 250)
  hydrogen_om_rate: number; // 수소발전 유지보수율 (%, 기본 13.3)
  re100_kepco_ratio: number; // RE100연계 한전 판매 적용 비율 (0~1, 기본 0.2)
  re100_rental_ratio: number; // RE100연계 임대료 적용 비율 (0~1, 기본 0.8)
  sub_price_standard: number; // 구독 서비스 절감 기준 단가 (원/kWh, 기본 210.5)
  share_company_ratio: number; // 수익배분형 회사 측 비율 (0~1, 기본 0.5)
  share_partner_ratio: number; // 수익배분형 파트너(지붕임대인) 측 비율 (0~1, 기본 0.5)
  share_ownership_transfer_years: number; // 수익배분형 소유권 이전 시점(년, 기본 15)
};

export type TariffPreset = {
  id: number;
  name: string;
  baseRate: number;
  savings: number;
};

export type RationalizationData = {
  base_eul: number;
  base_gap: number;
  base_usage: number;
  base_savings_manual: number;
  light_eul: number;
  light_gap: number;
  light_usage: number;
  mid_eul: number;
  mid_gap: number;
  mid_usage: number;
  max_eul: number;
  max_gap: number;
  max_usage: number;
};

export type ProposalMeta = {
  id: number;
  proposal_name: string;
  client_name: string;
  created_at: string;
  updated_at: string;
  last_used_at?: string | null;
};

// [수정] 상세 내역 필드 3개 추가 (totalSolarRevenue20, totalRationalization20, totalMaintenance20)
type SimulationResult = {
  totalInvestment: number;
  totalInvestmentUk: number;
  initialAnnualGen: number;
  annualSelfConsumption: number;
  annualSurplus: number;
  volume_self: number;
  volume_ec: number;
  volume_surplus_final: number;
  revenue_saving: number;
  revenue_ec: number;
  revenue_surplus: number;
  revenue_base_bill_savings: number;
  totalRationalizationSavings: number;
  annualGrossRevenue: number;
  annualOperatingProfit: number;
  annualMaintenanceCost: number;
  laborCostWon: number;
  self_final_profit: number;

  // [NEW] 20년 상세 내역
  totalSolarRevenue20: number;
  totalBaseBillSavings20: number;
  totalRationalization20: number;
  totalMaintenance20: number;

  rps_final_profit: number;
  fac_final_profit: number;
  rental_final_profit: number;
  sub_final_profit: number;
  rps_equity: number;
  rps_interest_only: number;
  rps_pmt: number;
  rps_net_1_5: number;
  rps_net_6_15: number;
  fac_interest_only: number;
  fac_pmt: number;
  fac_net_1: number;
  fac_net_2_10: number;
  rec_1000_common: number;
  rec_1000_rent: number;
  rec_1000_sub: number;
  rec_annual_common: number;
  rec_annual_rent: number;
  rec_annual_sub: number;
  self_roi_years: number;
  rps_roi_years: number;
  fac_roi_years: number;
  rental_revenue_yr: number;
  sub_revenue_yr: number;
  share_revenue_company_yr: number; // 수익배분형 회사 측 연간 수익 (1~N년차)
  share_revenue_partner_yr: number; // 수익배분형 파트너 측 연간 수익 (1~N년차)
  share_revenue_partner_after_yr: number; // 파트너 측 연간 수익 (N+1~20년차, 100%)
  share_revenue_avg_yr: number; // 파트너 측 20년 가중평균 연간 수익
  share_rec_count: number; // 수익배분형 1 REC(1,000kW) 환산 표기값
  share_rec_annual: number; // 수익배분형 REC 수익/연간
  share_final_profit_company: number; // 회사 측 누적 (소유권 이전 시점까지)
  share_final_profit_partner: number; // 파트너 측 누적
  share_transfer_years: number; // 소유권 이전 시점(년)
};

export interface ProposalState {
  siteImage: string | null;
  proposalId: number | null;
  proposalName: string;
  clientName: string;
  targetDate: string;
  address: string;
  roofAreas: RoofArea[];
  totalAreaPyeong: number;
  capacityKw: number;
  contractType: string;
  baseRate: number;
  voltageType: string;
  monthlyData: MonthlyData[];
  unitPriceSavings: number;
  unitPriceSell: number;
  peakReductionRatio: number;
  energyNote: string;
  rationalization: RationalizationData;
  config: SystemConfig; // 전역(회사 공통) 단가 — 설정 화면/새 문서가 보는 값
  financialSettings: FinancialSettings; // 전역 금융
  tariffPresets: TariffPreset[];
  // 불러온 자료의 스냅샷(저장 당시 단가/금융). null이면 전역값 사용.
  // 계산은 activeConfig ?? config 를 쓰고, 설정 화면은 항상 전역 config 를 본다.
  activeConfig: SystemConfig | null;
  activeFinancialSettings: FinancialSettings | null;
  selectedModel: BusinessModel;
  moduleTier: ModuleTier;
  useEc: boolean;
  truckCount: number;

  maintenanceRate: number;
  isMaintenanceAuto: boolean;
  maintenanceCostLimit: number;

  isRationalizationEnabled: boolean;
  isSurplusDiscarded: boolean;
  isEcSelfConsumption: boolean;
  ecSelfConsumptionCount: number;
  degradationRate: number;
  totalInvestment: number;
  recAveragePrice: number;
  showHydrogen: boolean; // 수소발전 비교 카드/박스 표시 토글 (Step0 + Preview 동기화, 기본 OFF)
  showExpansion: boolean; // "REC 5.0 비교" 확장 행/카드 표시 토글 (Preview + PDF 동기화, 기본 OFF)

  setSiteImage: (img: string | null) => void;
  setClientName: (name: string) => void;
  setTargetDate: (date: string) => void;
  setAddress: (addr: string) => void;
  setProposalName: (name: string) => void;
  addRoofArea: () => void;
  removeRoofArea: (id: string) => void;
  updateRoofArea: (
    id: string,
    field: 'name' | 'valueM2',
    value: string | number
  ) => void;
  recalculateCapacity: (areas: RoofArea[]) => void;
  setContractType: (
    name: string,
    baseRate: number,
    unitPriceSavings: number
  ) => void;
  setVoltageType: (type: string) => void;
  updateMonthlyData: (
    month: number,
    field: keyof MonthlyData,
    value: number
  ) => void;
  setMonthlyData: (data: MonthlyData[]) => void;
  copyJanToAll: () => void;
  copyFieldToAll: (field: keyof MonthlyData) => void;
  setEnergyNote: (note: string) => void;
  updateRationalization: (
    field: keyof RationalizationData,
    value: number
  ) => void;
  setSimulationOption: (field: any, value: any) => void;
  setTruckCount: (count: number) => void;
  updateConfig: (field: keyof SystemConfig, value: number) => void;
  setFinancialSettings: (settings: Partial<FinancialSettings>) => void;
  updateTariffPreset: (
    index: number,
    field: keyof TariffPreset,
    value: string | number
  ) => void;
  recalculateInvestment: () => void;
  setCapacityKw: (val: number) => void;
  setRecAveragePrice: (price: number) => void;
  setShowHydrogen: (val: boolean) => void;
  setShowExpansion: (val: boolean) => void;
  getProposalFileName: () => string;
  checkDuplicateName: (name: string, excludeId?: number) => Promise<boolean>;
  saveProposal: (customName?: string) => Promise<boolean>;
  saveAsProposal: (customName: string) => Promise<boolean>;
  renameProposal: (id: number, newName: string) => Promise<boolean>;
  fetchProposalList: () => Promise<ProposalMeta[]>;
  loadProposal: (id: number) => Promise<void>;
  deleteProposal: (id: number) => Promise<void>;
  resetProposal: () => void;
  /** 전역 공통 설정(단가·금융·요금제) 불러오기 — 앱 시작 시 1회. 비어있으면 코드 기본값으로 자동 시드. */
  loadGlobalConfig: () => Promise<void>;
  /** 현재 단가·금융·요금제를 전역 공통 설정으로 저장 → 모든 자료에 적용. */
  saveGlobalConfig: () => Promise<boolean>;
  /** 현재 열린 자료를 전역 최신 단가로 갱신(스냅샷 해제). 저장 시 그 값으로 확정된다. */
  applyGlobalConfigToActive: () => void;
  getSimulationResults: () => SimulationResult;
}

const PMT = (rate: number, nper: number, pv: number) => {
  if (rate === 0) return -pv / nper;
  const pvif = Math.pow(1 + rate, nper);
  return (rate * pv * pvif) / (pvif - 1);
};

const DEFAULT_TARIFFS: TariffPreset[] = [
  { id: 1, name: '산업용(을) 고압A - 선택2', baseRate: 8320, savings: 210.5 },
  { id: 2, name: '산업용(갑)2 고압A - 선택2', baseRate: 7470, savings: 136.47 },
  { id: 3, name: '산업용(갑)I 저압', baseRate: 5550, savings: 108.4 },
  { id: 4, name: '일반용(갑)I 저압', baseRate: 6160, savings: 114.4 },
  { id: 5, name: '산업용(을) 고압A - 선택I', baseRate: 7220, savings: 216 },
  { id: 6, name: '일반용(갑)2 고압A-선택2', baseRate: 8230, savings: 132.87 },
  { id: 7, name: '농사용(을) 고압A', baseRate: 1210, savings: 67.93 },
];

/**
 * 저장/복제 시 DB(input_data)에 넣을 직렬화 데이터를 구성한다.
 * saveProposal / saveAsProposal 양쪽이 공유 → 필드 누락(drift) 방지.
 * 주의: 토글성 UI 상태(showHydrogen, showExpansion 등)는 영속화하지 않는다.
 */
const buildProposalSaveData = (state: ProposalState) => ({
  clientName: state.clientName,
  targetDate: state.targetDate,
  address: state.address,
  roofAreas: state.roofAreas,
  monthlyData: state.monthlyData,
  contractType: state.contractType,
  baseRate: state.baseRate,
  unitPriceSavings: state.unitPriceSavings,
  energyNote: state.energyNote,
  rationalization: state.rationalization,
  selectedModel: state.selectedModel,
  moduleTier: state.moduleTier,
  useEc: state.useEc,
  truckCount: state.truckCount,
  maintenanceRate: state.maintenanceRate,
  isMaintenanceAuto: state.isMaintenanceAuto,
  maintenanceCostLimit: state.maintenanceCostLimit,
  isRationalizationEnabled: state.isRationalizationEnabled,
  isSurplusDiscarded: state.isSurplusDiscarded,
  isEcSelfConsumption: state.isEcSelfConsumption,
  ecSelfConsumptionCount: state.ecSelfConsumptionCount,
  degradationRate: state.degradationRate,
  // [스냅샷] 저장 당시의 단가·금융·요금제를 자료에 함께 저장한다.
  //   → 기존 자료는 과거 값 유지(전역 단가 변경은 새 자료에만 영향).
  //   불러온 자료면 그 스냅샷(activeConfig), 새 문서면 현재 전역값을 저장.
  config: state.activeConfig ?? state.config,
  financialSettings: state.activeFinancialSettings ?? state.financialSettings,
  tariffPresets: state.tariffPresets,
  recAveragePrice: state.recAveragePrice,
  siteImage: state.siteImage,
  capacityKw: state.capacityKw,
});

export const useProposalStore = create<ProposalState>((set, get) => ({
  // ... (초기 상태값들은 기존과 동일, 생략 없이 유지) ...
  siteImage: null,
  proposalId: null,
  proposalName: '',
  clientName: '(주)회사명',
  targetDate: new Date().toISOString().split('T')[0],
  address: '',
  roofAreas: [{ id: '1', name: 'A동 지붕', valueM2: 0 }],
  totalAreaPyeong: 0,
  capacityKw: 0,
  contractType: '산업용(을) 고압A - 선택2',
  baseRate: 8320,
  voltageType: '고압A',
  monthlyData: Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    usageKwh: 0,
    selfConsumption: 0,
    totalBill: 0,
    baseBill: 0,
    peakKw: 0,
    solarGeneration: 0,
  })),
  unitPriceSavings: 210.5,
  unitPriceSell: 210,
  peakReductionRatio: 0.359,
  energyNote: '',
  rationalization: {
    base_eul: 8320,
    base_gap: 7470,
    base_usage: 0,
    base_savings_manual: 0,
    light_eul: 113.23,
    light_gap: 93.27,
    light_usage: 0,
    mid_eul: 153.73,
    mid_gap: 109.1,
    mid_usage: 0,
    max_eul: 210.5,
    max_gap: 136.47,
    max_usage: 0,
  },
  config: {
    solar_radiation: 3.8,
    solar_panel_wattage: 645,
    solar_capacity_factor: 2.0,
    price_solar_premium: 0.97,
    price_solar_standard: 0.9,
    price_solar_economy: 0.84,
    price_ec_unit: 0.7,
    price_tractor: 0.4,
    price_platform: 0.3,
    price_labor_ec: 0.4,
    unit_price_kepco: 210,
    unit_price_savings: 136.47,
    unit_price_ec_1_5: 261.45,
    unit_price_ec_5_0: 441.15,
    unit_price_ec_self: 155.5,
    loan_rate_rps: 1.75,
    loan_rate_factoring: 5.1,
    rental_price_per_kw: 20000,
    subscription_price_per_kw: 40000,
    sub_price_self: 150,
    sub_price_surplus: 50,
    price_hydrogen_per_mw: 60,
    hydrogen_price_normal: 250,
    hydrogen_price_clean: 450,
    hydrogen_material_cost: 250,
    hydrogen_om_rate: 13.3,
    re100_kepco_ratio: 0.2,
    re100_rental_ratio: 0.8,
    sub_price_standard: 210.5,
    share_company_ratio: 0.5,
    share_partner_ratio: 0.5,
    share_ownership_transfer_years: 15,
  },
  financialSettings: {
    rps: {
      loanRatio: 80,
      equityRatio: 20,
      interestRate: 1.75,
      gracePeriod: 5,
      repaymentPeriod: 10,
    },
    factoring: {
      loanRatio: 100,
      interestRate: 5.1,
      gracePeriod: 1,
      repaymentPeriod: 9,
    },
  },
  tariffPresets: DEFAULT_TARIFFS,
  activeConfig: null,
  activeFinancialSettings: null,
  selectedModel: 'RE100',
  moduleTier: 'STANDARD',
  useEc: false,
  truckCount: 0,
  maintenanceRate: 5.0,
  isMaintenanceAuto: true,
  maintenanceCostLimit: 80000000,
  isRationalizationEnabled: false,
  isSurplusDiscarded: false,
  isEcSelfConsumption: false,
  ecSelfConsumptionCount: 1,
  degradationRate: 0.5,
  totalInvestment: 0,
  recAveragePrice: 80,
  showHydrogen: false,
  showExpansion: false,

  setSiteImage: (img) => set({ siteImage: img }),
  setClientName: (name) => set({ clientName: name }),
  setTargetDate: (date) => set({ targetDate: date }),
  setAddress: (addr) => set({ address: addr }),
  setProposalName: (name) => set({ proposalName: name }),
  addRoofArea: () => {
    const newAreas = [
      ...get().roofAreas,
      { id: Math.random().toString(36).substr(2, 9), name: '', valueM2: 0 },
    ];
    set({ roofAreas: newAreas });
    get().recalculateCapacity(newAreas);
  },
  removeRoofArea: (id) => {
    const newAreas = get().roofAreas.filter((r) => r.id !== id);
    set({ roofAreas: newAreas });
    get().recalculateCapacity(newAreas);
  },
  updateRoofArea: (id, field, value) => {
    const newAreas = get().roofAreas.map((area) =>
      area.id === id ? { ...area, [field]: value } : area
    );
    set({ roofAreas: newAreas });
    get().recalculateCapacity(newAreas);
  },
  recalculateCapacity: (areas) => {
    const state = get();
    const totalM2 = areas.reduce((sum, area) => sum + area.valueM2, 0);
    const totalPyeong = totalM2 * 0.3025;
    const factor =
      (state.activeConfig ?? state.config).solar_capacity_factor || 2.0;
    const capacity = Math.floor(totalPyeong / factor);
    set({ totalAreaPyeong: Math.round(totalPyeong), capacityKw: capacity });
    get().recalculateInvestment();
  },
  setContractType: (name, baseRate, unitPriceSavings) =>
    set({ contractType: name, baseRate, unitPriceSavings }),
  setVoltageType: (type) => set({ voltageType: type }),
  updateMonthlyData: (month, field, value) =>
    set((state) => ({
      monthlyData: state.monthlyData.map((d) =>
        d.month === month ? { ...d, [field]: value } : d
      ),
    })),
  setMonthlyData: (data) => set({ monthlyData: data }),
  copyJanToAll: () =>
    set((state) => {
      const jan = state.monthlyData[0];
      const newData = state.monthlyData.map((d, i) =>
        i === 0 ? d : { ...d, ...jan, month: d.month }
      );
      return { monthlyData: newData };
    }),
  copyFieldToAll: (field) =>
    set((state) => {
      const firstVal = state.monthlyData[0][field];
      const newData = state.monthlyData.map((d, i) =>
        i === 0 ? d : { ...d, [field]: firstVal }
      );
      return { monthlyData: newData };
    }),
  setEnergyNote: (note) => set({ energyNote: note }),
  updateRationalization: (field, value) =>
    set((state) => ({
      rationalization: { ...state.rationalization, [field]: value },
    })),
  setSimulationOption: (field, value) => {
    set((state) => {
      let newState = { ...state, [field]: value };
      if (field === 'isEcSelfConsumption') {
        if (value === true) {
          newState.useEc = false;
          newState.maintenanceRate = 5.0;
          newState.truckCount = 0;
          if (!state.ecSelfConsumptionCount)
            newState.ecSelfConsumptionCount = 1;
        } else {
          newState.maintenanceRate = 5.0;
        }
      }
      if (field === 'useEc') {
        if (value === true) {
          newState.isEcSelfConsumption = false;
          newState.maintenanceRate = 25.0;
          if (state.truckCount === 0) newState.truckCount = 3;
        } else {
          newState.isEcSelfConsumption = false;
          newState.maintenanceRate = 5.0;
          newState.truckCount = 0;
        }
      }
      return newState;
    });
    get().recalculateInvestment();
  },
  setTruckCount: (count) => {
    set({ truckCount: count });
    get().recalculateInvestment();
  },
  updateConfig: (field, value) => {
    set((state) => ({
      config: { ...state.config, [field]: value },
      // 자료가 열려 있으면(activeConfig 존재) 그 자료의 작업본에도 반영 → 우측 미리보기 즉시 갱신.
      // DB의 기존 스냅샷은 저장 전까지 불변(저장 안 하고 다시 열면 원래 값 복원).
      activeConfig: state.activeConfig
        ? { ...state.activeConfig, [field]: value }
        : null,
    }));
    if (field === 'solar_capacity_factor') {
      get().recalculateCapacity(get().roofAreas);
    } else {
      get().recalculateInvestment();
    }
  },
  setFinancialSettings: (settings) =>
    set((state) => {
      const mergedFinancial: FinancialSettings = {
        ...state.financialSettings,
        ...settings,
        rps: { ...state.financialSettings.rps, ...(settings.rps || {}) },
        factoring: {
          ...state.financialSettings.factoring,
          ...(settings.factoring || {}),
        },
      };

      return {
        financialSettings: mergedFinancial,
        // 금융 설정 변경 시, 기존 config 내 대출 이자율 필드도 함께 동기화
        config: {
          ...state.config,
          loan_rate_rps: mergedFinancial.rps.interestRate,
          loan_rate_factoring: mergedFinancial.factoring.interestRate,
        },
      };
    }),
  updateTariffPreset: (index, field, value) => {
    set((state) => {
      const newPresets = [...state.tariffPresets];
      newPresets[index] = { ...newPresets[index], [field]: value };
      return { tariffPresets: newPresets };
    });
    const state = get();
    const updated = state.tariffPresets[index];
    if (state.contractType === updated.name)
      get().setContractType(updated.name, updated.baseRate, updated.savings);
  },
  recalculateInvestment: () => {
    const state = get();
    const {
      capacityKw,
      moduleTier,
      useEc,
      selectedModel,
      truckCount,
      isEcSelfConsumption,
      ecSelfConsumptionCount,
    } = state;
    // 불러온 자료면 스냅샷, 아니면 전역 단가
    const config = state.activeConfig ?? state.config;
    let unitPrice = config.price_solar_standard;
    if (moduleTier === 'PREMIUM') unitPrice = config.price_solar_premium;
    if (moduleTier === 'ECONOMY') unitPrice = config.price_solar_economy;

    const solarCost = (capacityKw / 100) * unitPrice;
    const calculatedPlatformCost = Math.min((capacityKw / 100) * 0.1, 0.3);

    let ecCost = 0,
      tractorCost = 0,
      platformCost = 0;

    if (selectedModel !== 'KEPCO') {
      if (isEcSelfConsumption) {
        const count = ecSelfConsumptionCount || 1;
        ecCost = count * config.price_ec_unit;
        tractorCost = 0;
        platformCost = calculatedPlatformCost;
      } else if (useEc) {
        ecCost = truckCount * config.price_ec_unit;
        tractorCost = truckCount > 0 ? config.price_tractor : 0;
        platformCost = truckCount > 0 ? calculatedPlatformCost : 0;
      }
    }
    set({
      totalInvestment: solarCost + ecCost + tractorCost + platformCost,
    });
  },
  setCapacityKw: (val) => {
    set({ capacityKw: val });
    get().recalculateInvestment();
  },
  setRecAveragePrice: (price) => set({ recAveragePrice: price }),
  setShowHydrogen: (val) => set({ showHydrogen: val }),
  setShowExpansion: (val) => set({ showExpansion: val }),
  getProposalFileName: () => {
    const state = get();
    const date = new Date();
    const yy = String(date.getFullYear()).slice(2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const dateStr = `${yy}${mm}${dd}`;
    const isEcActive =
      (state.useEc || state.isEcSelfConsumption) &&
      state.selectedModel !== 'KEPCO';
    const ecPart = isEcActive
      ? `_EC${state.useEc ? state.truckCount : state.ecSelfConsumptionCount}대`
      : '';
    return `분석자료_${state.clientName}_${state.capacityKw}kW${ecPart}_${dateStr}`;
  },
  checkDuplicateName: async (name, excludeId) => {
    let query = supabase
      .from('proposals')
      .select('id')
      .eq('proposal_name', name);
    if (excludeId) query = query.neq('id', excludeId);
    const { data, error } = await query;
    if (error) {
      console.error('중복 체크 실패:', error);
      return false;
    }
    return data && data.length > 0;
  },
  saveProposal: async (customName) => {
    const state = get();
    const defaultName = get().getProposalFileName();
    const finalName = customName || state.proposalName || defaultName;
    const isDuplicate = await get().checkDuplicateName(
      finalName,
      state.proposalId || undefined
    );
    if (isDuplicate) {
      alert('❌ 이미 같은 이름의 분석자료가 존재합니다.');
      return false;
    }
    const saveData = buildProposalSaveData(state);
    try {
      if (state.proposalId) {
        const { error } = await supabase
          .from('proposals')
          .update({
            client_name: state.clientName,
            proposal_name: finalName,
            address: state.address,
            input_data: saveData,
            updated_at: new Date().toISOString(),
            last_used_at: new Date().toISOString(),
          })
          .eq('id', state.proposalId);
        if (error) throw error;
        set({ proposalName: finalName });
        alert(`✅ '${finalName}' 수정 완료`);
      } else {
        const { data, error } = await supabase
          .from('proposals')
        .insert({
          client_name: state.clientName,
          proposal_name: finalName,
          address: state.address,
          input_data: saveData,
          status: 'completed',
          last_used_at: new Date().toISOString(),
        })
        .select()
        .single();
        if (error) throw error;
        if (data) {
          set({ proposalId: data.id, proposalName: finalName });
          alert(`✅ '${finalName}' 저장 완료`);
        }
      }
      return true;
    } catch (error: any) {
      console.error('저장 실패:', error);
      alert(`저장 실패: ${error.message}`);
      return false;
    }
  },
  saveAsProposal: async (customName) => {
    const isDuplicate = await get().checkDuplicateName(customName);
    if (isDuplicate) {
      alert(
        '❌ 이미 같은 이름의 분석자료가 존재합니다. 다른 이름을 사용해주세요.'
      );
      return false;
    }
    // 복제 = 새 자료 → 단가·금융은 현재 전역 기준으로 재계산해 저장(과거 스냅샷 미승계).
    // 나머지 입력(고객/사용량/용량 등)은 그대로 복사됨.
    get().applyGlobalConfigToActive();
    const state = get();
    const saveData = buildProposalSaveData(state);
    try {
      const { data, error } = await supabase
        .from('proposals')
        .insert({
          client_name: state.clientName,
          proposal_name: customName,
          address: state.address,
          input_data: saveData,
          status: 'completed',
          last_used_at: new Date().toISOString(),
        })
        .select()
        .single();
      if (error) throw error;
      if (data) {
        set({ proposalId: data.id, proposalName: customName });
        alert(`✅ '${customName}'(으)로 복제 저장되었습니다.`);
        return true;
      }
      return false;
    } catch (error: any) {
      console.error('다른 이름으로 저장 실패:', error);
      alert(`저장 실패: ${error.message}`);
      return false;
    }
  },
  renameProposal: async (id, newName) => {
    const isDuplicate = await get().checkDuplicateName(newName, id);
    if (isDuplicate) {
      alert('❌ 중복된 이름입니다.');
      return false;
    }
    try {
      const { error } = await supabase
        .from('proposals')
        .update({
          proposal_name: newName,
          updated_at: new Date().toISOString(),
          last_used_at: new Date().toISOString(),
        })
        .eq('id', id);
      if (error) throw error;
      if (get().proposalId === id) set({ proposalName: newName });
      alert('✅ 변경 완료');
      return true;
    } catch (error: any) {
      alert(`변경 실패: ${error.message}`);
      return false;
    }
  },
  fetchProposalList: async () => {
    try {
      const { data, error } = await supabase
        .from('proposals')
        .select('id, proposal_name, client_name, created_at, updated_at, last_used_at')
        .order('last_used_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch (error: any) {
      console.error('목록 로드 실패:', error);
      return [];
    }
  },
  loadProposal: async (id) => {
    try {
      const { data, error } = await supabase
        .from('proposals')
        .select('*')
        .eq('id', id)
        .single();
      if (error) throw error;
      if (!data) throw new Error('데이터 없음');
      // [스냅샷 유지] 자료 저장 당시의 단가·금융·요금제(스냅샷)를 그대로 사용한다.
      //   → 기존 자료는 과거 값 유지. 전역 단가 변경은 새 자료에만 영향.
      //   (스냅샷에 없는 신규 키만 전역값으로 보정)
      let finalCapacity = data.input_data.capacityKw;
      if (finalCapacity === undefined || finalCapacity === null) {
        const totalM2 = (data.input_data.roofAreas || []).reduce(
          (sum: number, area: any) => sum + (area.valueM2 || 0),
          0
        );
        const totalPyeong = totalM2 * 0.3025;
        finalCapacity = Math.floor(totalPyeong / 2);
      }
      set({
        proposalId: data.id,
        proposalName: data.proposal_name || data.client_name,
        ...data.input_data,
        capacityKw: finalCapacity,
        // 전역 설정(config/financial/tariff)은 그대로 유지한다(설정 화면·새 문서는 전역을 본다).
        // 자료의 스냅샷은 activeConfig/activeFinancialSettings 에 담아 '계산만' 그 값을 쓴다.
        // baseRate/unitPriceSavings 는 위 ...data.input_data 스냅샷 그대로 사용.
        config: get().config,
        financialSettings: get().financialSettings,
        tariffPresets: get().tariffPresets,
        activeConfig: data.input_data.config
          ? { ...get().config, ...data.input_data.config }
          : null,
        activeFinancialSettings: data.input_data.financialSettings ?? null,
        isMaintenanceAuto: data.input_data.isMaintenanceAuto ?? true,
        maintenanceCostLimit: data.input_data.maintenanceCostLimit ?? 80000000,
        isRationalizationEnabled:
          data.input_data.isRationalizationEnabled ?? false,
        isSurplusDiscarded: data.input_data.isSurplusDiscarded ?? false,
        isEcSelfConsumption: data.input_data.isEcSelfConsumption ?? false,
        ecSelfConsumptionCount: data.input_data.ecSelfConsumptionCount ?? 1,
        recAveragePrice: data.input_data.recAveragePrice ?? 80,
        siteImage: data.input_data.siteImage || null,
        showHydrogen: false, // UI 토글은 항상 OFF로 시작 (영속화하지 않음)
        showExpansion: false, // UI 토글은 항상 OFF로 시작 (영속화하지 않음)
      });
      get().recalculateInvestment();
      await supabase
        .from('proposals')
        .update({ last_used_at: new Date().toISOString() })
        .eq('id', id);
      alert(`✅ '${data.proposal_name}' 불러오기 완료`);
    } catch (error: any) {
      alert(`불러오기 실패: ${error.message}`);
    }
  },
  deleteProposal: async (id) => {
    try {
      const { error } = await supabase.from('proposals').delete().eq('id', id);
      if (error) throw error;
      if (get().proposalId === id) get().resetProposal();
      alert('🗑️ 삭제되었습니다.');
    } catch (error: any) {
      alert(`삭제 실패: ${error.message}`);
    }
  },
  resetProposal: () => {
    // 새 문서는 전역 요금제표의 기본 요금제로 시작(과거 자료의 요금제/기본요금이 안 남도록)
    const g = get();
    const defaultName = '산업용(을) 고압A - 선택2';
    const dp =
      g.tariffPresets.find((p) => p.name === defaultName) ?? g.tariffPresets[0];
    set({
      siteImage: null,
      proposalId: null,
      proposalName: '',
      clientName: '',
      address: '',
      monthlyData: Array.from({ length: 12 }, (_, i) => ({
        month: i + 1,
        usageKwh: 0,
        selfConsumption: 0,
        totalBill: 0,
        baseBill: 0,
        peakKw: 0,
        solarGeneration: 0,
      })),
      roofAreas: [{ id: '1', name: 'A동 지붕', valueM2: 0 }],
      totalAreaPyeong: 0,
      capacityKw: 0,
      energyNote: '',
      rationalization: {
        base_eul: 8320,
        base_gap: 7470,
        base_usage: 3600,
        base_savings_manual: 0,
        light_eul: 113.23,
        light_gap: 93.27,
        light_usage: 0,
        mid_eul: 153.73,
        mid_gap: 109.1,
        mid_usage: 0,
        max_eul: 210.5,
        max_gap: 136.47,
        max_usage: 0,
      },
      useEc: false,
      truckCount: 0,
      maintenanceRate: 5.0,
      totalInvestment: 0,
      recAveragePrice: 80,
      // tariffPresets/config/financialSettings 는 전역값 유지(여기서 초기화하지 않음)
      // 스냅샷 해제 → 새 문서는 전역 단가로 계산
      activeConfig: null,
      activeFinancialSettings: null,
      // 요금제 선택값(기본요금·절감단가)도 전역 기본 요금제로 리셋
      contractType: dp ? dp.name : defaultName,
      baseRate: dp ? dp.baseRate : 8320,
      unitPriceSavings: dp ? dp.savings : 210.5,
      isMaintenanceAuto: true,
      maintenanceCostLimit: 80000000,
      isRationalizationEnabled: false,
      isSurplusDiscarded: false,
      isEcSelfConsumption: false,
      ecSelfConsumptionCount: 1,
      showHydrogen: false,
      showExpansion: false,
    });
  },
  loadGlobalConfig: async () => {
    try {
      const { data, error } = await supabase
        .from('app_config')
        .select('config, financial_settings, tariff_presets')
        .eq('id', 1)
        .maybeSingle();
      if (error) throw error;
      if (data) {
        set((state) => ({
          config: { ...state.config, ...(data.config || {}) },
          financialSettings: data.financial_settings || state.financialSettings,
          tariffPresets: data.tariff_presets || state.tariffPresets,
        }));
        // 현재 선택된 요금제의 기본요금·절감단가도 전역 요금제표 최신값으로 동기화.
        // (이게 없으면 새로고침 시 tariffPresets만 갱신되고 화면의 baseRate는 옛값으로 남음)
        const s = get();
        const matched = s.tariffPresets.find((p) => p.name === s.contractType);
        if (matched) {
          set({ baseRate: matched.baseRate, unitPriceSavings: matched.savings });
        }
        get().recalculateInvestment();
      } else {
        // 전역 설정이 아직 없으면 현재 코드 기본값으로 1회 시드
        await get().saveGlobalConfig();
      }
    } catch (err) {
      console.warn('전역 설정 로드 실패 — 코드 기본값 사용', err);
    }
  },
  saveGlobalConfig: async () => {
    try {
      const state = get();
      const { error } = await supabase.from('app_config').upsert({
        id: 1,
        config: state.config,
        financial_settings: state.financialSettings,
        tariff_presets: state.tariffPresets,
        updated_at: new Date().toISOString(),
      });
      if (error) throw error;
      return true;
    } catch (err: any) {
      console.error('전역 설정 저장 실패', err);
      alert(`전역 설정 저장 실패: ${err.message}`);
      return false;
    }
  },
  applyGlobalConfigToActive: () => {
    // 스냅샷 해제 → 현재 열린 자료가 전역 최신 단가/금융으로 계산됨.
    // 선택된 요금제의 기본요금·절감단가도 전역 요금제표 최신값으로 갱신.
    const g = get();
    const matched = g.tariffPresets.find((p) => p.name === g.contractType);
    set({
      activeConfig: null,
      activeFinancialSettings: null,
      ...(matched
        ? { baseRate: matched.baseRate, unitPriceSavings: matched.savings }
        : {}),
    });
    get().recalculateInvestment();
  },
  getSimulationResults: () => {
    const state = get();
    const {
      rationalization,
      truckCount,
      monthlyData,
      capacityKw,
      selectedModel,
      useEc,
      isRationalizationEnabled,
      isSurplusDiscarded,
      contractType,
      isEcSelfConsumption,
      ecSelfConsumptionCount,
    } = state;
    // 불러온 자료면 스냅샷(activeConfig), 아니면 전역값으로 계산
    const config = state.activeConfig ?? state.config;
    const financialSettings =
      state.activeFinancialSettings ?? state.financialSettings;

    // 1. 투자비 계산 (플랫폼 비용 자동화 포함)
    const calculatedPlatformCost = Math.min((capacityKw / 100) * 0.1, 0.3);
    let solarPrice = config.price_solar_standard;
    if (state.moduleTier === 'PREMIUM') solarPrice = config.price_solar_premium;
    else if (state.moduleTier === 'ECONOMY')
      solarPrice = config.price_solar_economy;

    const solarCost = (capacityKw / 100) * solarPrice;
    let activeEcCount = 0;
    if (isEcSelfConsumption) activeEcCount = ecSelfConsumptionCount || 1;
    else if (useEc) activeEcCount = truckCount > 0 ? truckCount : 3;

    let ecCost = 0;
    let infraCost = 0;

    if (selectedModel !== 'KEPCO') {
      ecCost = activeEcCount * config.price_ec_unit;
      if (isEcSelfConsumption) {
        infraCost = calculatedPlatformCost;
      } else if (useEc && truckCount > 0) {
        infraCost = config.price_tractor + calculatedPlatformCost;
      }
    }

    const calculatedTotalInvestment = solarCost + ecCost + infraCost;

    // 원화 환산 후 10만원 단위 절삭(내림) → 448,275,000 → 448,200,000 (엑셀 표기와 동일)
    const rawTotal = Math.round(calculatedTotalInvestment * 100000000);
    const totalInvestment = Math.floor(rawTotal / 100000) * 100000;
    const totalInvestmentUk = totalInvestment / 100000000;

    // 2. 연간 기본 데이터 계산
    const solarRadiation = config.solar_radiation || 3.8;
    const initialAnnualGen = monthlyData.reduce((acc, cur) => {
      const days = new Date(2025, cur.month, 0).getDate();
      return acc + capacityKw * solarRadiation * days;
    }, 0);

    let volume_self = 0,
      volume_ec = 0,
      volume_surplus_final = 0;
    let revenue_saving = 0,
      revenue_ec = 0,
      revenue_surplus = 0,
      revenue_base_bill_savings = 0,
      totalRationalizationSavings = 0;
    let annualGrossRevenue = 0;

    // [기본료 절감] 절감후 피크산정 소계(합산) - KEPCO 제외, monthlyData 기반
    if (selectedModel !== 'KEPCO') {
      const totalUsageYear = monthlyData.reduce(
        (acc, cur) => acc + cur.usageKwh,
        0
      );
      const totalSelfYear = monthlyData.reduce(
        (acc, cur) => acc + cur.selfConsumption,
        0
      );
      const dynamicPeakRatio =
        totalUsageYear > 0 ? totalSelfYear / totalUsageYear : 0;
      monthlyData.forEach((data) => {
        let baseBillSaving = 0;
        if (data.peakKw > 0) {
          baseBillSaving = Math.max(
            0,
            data.baseBill - state.baseRate * data.peakKw
          );
        } else {
          baseBillSaving = data.baseBill * dynamicPeakRatio;
        }
        revenue_base_bill_savings += baseBillSaving;
      });
    }

    if (selectedModel === 'KEPCO') {
      volume_self = 0;
      volume_ec = 0;
      if (isSurplusDiscarded) {
        volume_surplus_final = 0;
        revenue_surplus = 0;
      } else {
        volume_surplus_final = initialAnnualGen;
        revenue_surplus = initialAnnualGen * config.unit_price_kepco;
      }
      annualGrossRevenue = revenue_surplus;
    } else {
      const annualSelfConsumptionCalc = monthlyData.reduce(
        (acc, cur) => acc + cur.selfConsumption,
        0
      );
      volume_self = Math.min(initialAnnualGen, annualSelfConsumptionCalc);

      const rawSurplus = Math.max(
        0,
        initialAnnualGen - annualSelfConsumptionCalc
      );

      let ecCapacityAnnual = 0;
      if (isEcSelfConsumption) {
        const count = ecSelfConsumptionCount || 1;
        ecCapacityAnnual = count * 100 * 1 * 365;
      } else {
        ecCapacityAnnual = truckCount * 100 * 4 * 365;
      }

      if (useEc || isEcSelfConsumption) {
        volume_ec = Math.min(rawSurplus, ecCapacityAnnual);
      }

      if (isSurplusDiscarded) volume_surplus_final = 0;
      else volume_surplus_final = Math.max(0, rawSurplus - volume_ec);

      const appliedSavingsPrice =
        state.unitPriceSavings || config.unit_price_savings;
      let appliedSellPrice = config.unit_price_kepco;

      if (isEcSelfConsumption) {
        appliedSellPrice = config.unit_price_ec_self;
      } else {
        if (selectedModel === 'RE100')
          appliedSellPrice = config.unit_price_ec_1_5;
        if (selectedModel === 'REC5')
          appliedSellPrice = config.unit_price_ec_5_0;
      }

      const isEul = state.contractType.includes('(을)');
      const saving_base = rationalization.base_savings_manual || 0;
      const saving_light =
        (rationalization.light_eul - rationalization.light_gap) *
        rationalization.light_usage;
      const saving_mid =
        (rationalization.mid_eul - rationalization.mid_gap) *
        rationalization.mid_usage;
      const saving_max =
        (rationalization.max_eul - rationalization.max_gap) *
        rationalization.max_usage;

      totalRationalizationSavings =
        isEul && isRationalizationEnabled
          ? saving_base + saving_light + saving_mid + saving_max
          : 0;

      revenue_saving = volume_self * appliedSavingsPrice;
      revenue_ec = volume_ec * appliedSellPrice;
      revenue_surplus = isSurplusDiscarded
        ? 0
        : volume_surplus_final * config.unit_price_kepco;

      annualGrossRevenue =
        revenue_saving +
        revenue_ec +
        revenue_surplus +
        revenue_base_bill_savings +
        totalRationalizationSavings;
    }

    // 3. 비용 계산 (1차년도 기준 고정값)
    const laborCostWon =
      truckCount > 0 &&
      useEc &&
      selectedModel !== 'KEPCO' &&
      !isEcSelfConsumption
        ? config.price_labor_ec * 100000000
        : 0;

    // [주의] 유지보수비는 "1차년도 매출" 기준으로 산정하여 20년간 고정
    const annualMaintenanceCost =
      (annualGrossRevenue * state.maintenanceRate) / 100 + laborCostWon;
    const annualOperatingProfit = annualGrossRevenue - annualMaintenanceCost; // 1차년도 순수익

    // 4. [수정됨] 20년 누적 수익 계산 (항목별 분리 적용)
    const degradationRateDecimal = -(state.degradationRate / 100);
    const R = 1 + degradationRateDecimal;
    const n = 20;

    // (1) 연간 수익총액(J16) 기준 20년 수익 (엑셀 동일: J16*(1-(1+K25/100)^20)/(1-(1+K25/100)))
    //     J16 = 자가소비 + EC + 기본료 절감 + 잉여 (기본료 포함, 별도 기본료 20년 계산 없음)
    const annualRevenueFor20Yr =
      revenue_saving + revenue_ec + revenue_surplus + revenue_base_bill_savings;
    const totalSolarRevenue20 =
      (annualRevenueFor20Yr * (1 - Math.pow(R, n))) / (1 - R);

    // (2) 기본료 절감 20년 - 엑셀에는 없음(J16에 포함), 웹 표시용 0
    const totalBaseBillSavings20 = 0;

    // (3) 전기요금 합리화 절감액 (매년 고정, 감소 안 함)
    const totalRationalization20 = totalRationalizationSavings * 20;

    // (4) 유지보수 비용: 3년 무상, 17년 유상만 계산
    const totalMaintenance20 = annualMaintenanceCost * 17;

    // (5) 최종 20년 누적 순수익 (태양광20년 + 합리화20년 - 유지보수17년)
    const self_final_profit =
      totalSolarRevenue20 + totalRationalization20 - totalMaintenance20;

    // --- 금융 비용 처리 (절삭된 totalInvestment 사용) ---
    const rps = financialSettings.rps;
    const rps_rate = rps.interestRate / 100;
    const rps_loan = totalInvestment * (rps.loanRatio / 100);
    const rps_equity = totalInvestment * (rps.equityRatio / 100);
    const rps_interest_only = rps_loan * rps_rate;
    const rps_pmt = PMT(rps_rate, rps.repaymentPeriod, -rps_loan);

    // RPS 최종수익 = (순수익 합계) - (총 이자 및 원금 상환액)
    const rps_final_profit =
      self_final_profit -
      rps_interest_only * rps.gracePeriod -
      Math.abs(rps_pmt) * rps.repaymentPeriod;

    const rps_net_1_5 = annualOperatingProfit - rps_interest_only;
    const rps_net_6_15 = annualOperatingProfit + rps_pmt;

    const fac = financialSettings.factoring;
    const fac_rate = fac.interestRate / 100;
    const fac_loan = totalInvestment * (fac.loanRatio / 100);
    const fac_interest_only = fac_loan * fac_rate;
    const fac_pmt = PMT(fac_rate, fac.repaymentPeriod, -fac_loan);

    const fac_final_profit =
      self_final_profit -
      fac_interest_only * fac.gracePeriod -
      Math.abs(fac_pmt) * fac.repaymentPeriod;

    const fac_net_1 = annualOperatingProfit - fac_interest_only;
    const fac_net_2_10 = annualOperatingProfit + fac_pmt;

    // 임대/구독 등 기타 계산
    // RE100연계: 용량의 일부(re100_kepco_ratio)는 한전 판매, 나머지(re100_rental_ratio)는 임대료
    // [정책] 자연감소 미적용 — 임대/구독/수익배분형은 단순 곱하기 20 (사용자 결정 2026-05-20)
    const re100KepcoRatio = config.re100_kepco_ratio ?? 0.2;
    const re100RentalRatio = config.re100_rental_ratio ?? 0.8;
    const rental_revenue_yr =
      capacityKw *
        re100KepcoRatio *
        config.unit_price_kepco *
        solarRadiation *
        365 +
      capacityKw * re100RentalRatio * config.rental_price_per_kw;
    const rental_final_profit = rental_revenue_yr * 20;

    // 구독 서비스: 절감 베이스 단가(sub_price_standard) - 가입자 자가소비 단가(sub_price_self)
    const price_standard = config.sub_price_standard ?? 210.5;
    const annualSelfConsumptionForSub = monthlyData.reduce(
      (acc, cur) => acc + cur.selfConsumption,
      0
    );
    // 태양광으로 발전한 것보다 더 자가소비할 수는 없음 → 발전량으로 상한.
    // 엑셀의 IF(자가소비>발전, 발전량 기준, …) 분기와 동일한 효과(절감분 = 60.5 × min(발전,자가소비)).
    // 자가소비 < 발전(잉여 양수)이면 min=자가소비라 기존 동작과 동일, 자가소비 > 발전일 때만 교정됨.
    const subSelfConsumed = Math.min(
      initialAnnualGen,
      annualSelfConsumptionForSub
    );
    const sub_benefit_savings =
      subSelfConsumed * (price_standard - config.sub_price_self);
    const rawSurplusForSub = Math.max(
      0,
      initialAnnualGen - annualSelfConsumptionForSub
    );
    const sub_revenue_surplus = rawSurplusForSub * config.sub_price_surplus;
    const sub_revenue_yr = sub_benefit_savings + sub_revenue_surplus;
    // [정책] 자연감소 미적용 — 단순 곱하기 20
    const sub_final_profit = sub_revenue_yr * 20;

    // 수익배분형 (지붕 임대 + 발전사업자 운영 모델)
    // - 사업 구조: 고객사는 자가소비 없이 지붕만 임대, 설치된 태양광 패널의
    //   발전 전력을 100% 외부 판매 (한전)하고 매출을 회사:파트너 배분
    // - 베이스: 연간 발전량(initialAnnualGen) × 한전 판매 단가(unit_price_kepco)
    //   → 자가소비 절감·EC·기본료 절감은 적용하지 않음 (사업 구조가 다름)
    // - share_ownership_transfer_years 후 발전 설비 소유권을 파트너에게 이전
    const shareCompanyRatio = config.share_company_ratio ?? 0.5;
    const sharePartnerRatio = config.share_partner_ratio ?? 0.5;
    const shareTransferYears = config.share_ownership_transfer_years ?? 15;
    const shareSalesRevenue = initialAnnualGen * config.unit_price_kepco;
    const share_revenue_company_yr = shareSalesRevenue * shareCompanyRatio;
    const share_revenue_partner_yr = shareSalesRevenue * sharePartnerRatio;

    // 20년 누적 산정 (소유권 이전 시점 N년 기준):
    //  - 회사 측: 1~N년차만 수익, 이후 0 (설비 무상 이전)
    //  - 고객 측: 1~N년차는 배분 비율 적용, N+1~20년차는 발전 매출 100% 귀속
    // [정책] 자연감소 미적용 — 단순 곱하기 (사용자 결정 2026-05-20)
    const yearsBeforeTransfer = Math.min(20, Math.max(0, shareTransferYears));
    const yearsAfterTransfer = Math.max(0, 20 - yearsBeforeTransfer);
    const share_final_profit_company =
      share_revenue_company_yr * yearsBeforeTransfer;
    const share_final_profit_partner =
      share_revenue_partner_yr * yearsBeforeTransfer +
      shareSalesRevenue * yearsAfterTransfer;

    // 20년 가중평균 연간수익 (1~N년 절반 + N+1~20년 전액)
    // = J13 in 엑셀 = (1~15년 연간수입 × 15 + 16~20년 연간수입 × 5) / 20
    const share_revenue_avg_yr = share_final_profit_partner / 20;

    const recPrice = state.recAveragePrice || 80;
    const rec_1000_common = annualOperatingProfit / recPrice / 1000;
    const rec_1000_rent = (capacityKw * re100KepcoRatio * solarRadiation * 365) / 1000;
    const rec_1000_sub = sub_revenue_yr / recPrice / 1000;
    const rec_annual_common = rec_1000_common * recPrice * 1000;
    const rec_annual_rent = rec_1000_rent * recPrice * 1000;
    const rec_annual_sub = rec_1000_sub * recPrice * 1000;

    // 수익배분형 REC (엑셀 산식 동일):
    //   1 REC = 20년 가중평균 연수익 / REC 단가 / 1000
    //   REC 수익/연간 = 1 REC × REC 단가 × 1000 (= 가중평균 연수익)
    const share_rec_count = share_revenue_avg_yr / recPrice / 1000;
    const share_rec_annual = share_rec_count * recPrice * 1000;

    const self_roi_years =
      annualOperatingProfit > 0 ? totalInvestment / annualOperatingProfit : 0;
    const rps_roi_years =
      rps_final_profit / 20 > 0 ? totalInvestment / (rps_final_profit / 20) : 0;
    const fac_roi_years =
      fac_final_profit / 20 > 0 ? totalInvestment / (fac_final_profit / 20) : 0;

    return {
      totalInvestment, // 절삭된 금액
      totalInvestmentUk, // 절삭된 억 단위
      initialAnnualGen,
      annualSelfConsumption:
        selectedModel === 'KEPCO'
          ? 0
          : monthlyData.reduce((acc, cur) => acc + cur.selfConsumption, 0),
      annualSurplus:
        selectedModel === 'KEPCO'
          ? initialAnnualGen
          : Math.max(
              0,
              initialAnnualGen -
                monthlyData.reduce((acc, cur) => acc + cur.selfConsumption, 0)
            ),
      volume_self,
      volume_ec,
      volume_surplus_final,
      revenue_saving,
      revenue_ec,
      revenue_surplus,
      revenue_base_bill_savings,
      totalRationalizationSavings,
      annualGrossRevenue,
      annualOperatingProfit,
      annualMaintenanceCost,
      laborCostWon,
      self_final_profit,
      // [NEW] 20년 상세 내역 반환
      totalSolarRevenue20,
      totalBaseBillSavings20,
      totalRationalization20,
      totalMaintenance20,
      rps_final_profit,
      fac_final_profit,
      rental_final_profit,
      sub_final_profit,
      rps_equity,
      rps_interest_only,
      rps_pmt,
      rps_net_1_5,
      rps_net_6_15,
      fac_interest_only,
      fac_pmt,
      fac_net_1,
      fac_net_2_10,
      rec_1000_common,
      rec_1000_rent,
      rec_1000_sub,
      rec_annual_common,
      rec_annual_rent,
      rec_annual_sub,
      self_roi_years,
      rps_roi_years,
      fac_roi_years,
      rental_revenue_yr,
      sub_revenue_yr,
      share_revenue_company_yr,
      share_revenue_partner_yr,
      share_revenue_partner_after_yr: shareSalesRevenue, // 16~20년차 = 매출 100%
      share_revenue_avg_yr,
      share_rec_count,
      share_rec_annual,
      share_final_profit_company,
      share_final_profit_partner,
      share_transfer_years: shareTransferYears,
    };
  },
}));
