"use client";

import * as React from 'react';
import { useState, useEffect } from 'react';
import { Leaf, Bot, BarChart3, CheckCircle, CloudOff, Recycle, Users, Lightbulb, ShoppingCart, Loader2, ChevronRight, Info, Building2, Package, DollarSign, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface Product {
  id: string;
  name: string;
  category: string;
}

interface RecommendedProduct {
  company: string;
  model: string;
  price: number;
  rating: number;
  specifications: string[];
  certifications: string[];
  supplier: string;
  deliveryTime: string;
}

interface Metric {
  id: string;
  icon: React.ReactNode;
  label: string;
  successText: string;
  failureText: string;
  options?: string[];
  description?: string;
  getEvidence?: (productName: string) => {
    value: string;
    comparison: string;
    source: string;
    details: string[];
    certification?: string;
  };
}

const products: Product[] = [
  { id: 'chair', name: '사무용 의자', category: '가구' },
  { id: 'desk', name: '사무용 책상', category: '가구' },
  { id: 'monitor', name: '모니터', category: '전자제품' },
  { id: 'printer', name: '프린터', category: '전자제품' },
  { id: 'paper', name: '복사용지', category: '문구' },
  { id: 'pen', name: '볼펜', category: '문구' },
  { id: 'lamp', name: 'LED 조명', category: '조명' },
  { id: 'keyboard', name: '키보드', category: '전자제품' },
];

const metrics: Metric[] = [
  { 
    id: 'metric1', 
    icon: <CheckCircle className="w-6 h-6" />, 
    label: '녹색 제품 인증 여부',
    successText: '인증 완료', 
    failureText: '인증 없음',
    options: ['환경부 인증', '에너지 효율 1등급', '친환경 인증 마크', '탄소라벨 인증'],
    description: '녹색 제품 인증은 환경부에서 인정하는 친환경 제품 인증입니다. 다양한 인증 기준을 선택할 수 있습니다.',
    getEvidence: (productName: string) => ({
      value: '환경부 녹색제품 인증 완료',
      comparison: '시장 평균 대비 인증 제품 비율 23% → 이 제품은 인증 보유',
      source: '환경부 녹색제품 인증시스템 (2024.12 기준)',
      details: [
        `• 인증번호: GP-2024-${productName.slice(0, 2).toUpperCase()}-001234`,
        '• 인증일자: 2024년 11월 15일',
        '• 인증 유효기간: 2027년 11월 14일까지',
        '• 인증 항목: 유해물질 저감, 재활용 소재 사용, 에너지 효율',
        '• 검증 기관: 한국환경산업기술원'
      ],
      certification: '환경부 녹색제품 인증서'
    })
  },
  { 
    id: 'metric2', 
    icon: <CloudOff className="w-6 h-6" />, 
    label: '제품별 탄소발자국 데이터',
    successText: '탄소 30%↓', 
    failureText: '높음 (대체 필요)',
    options: ['탄소 배출량 30% 감소', '탄소 배출량 50% 감소', '탄소 중립 제품', '재생 에너지 사용'],
    description: '제품의 생산, 운송, 사용, 폐기 전 과정에서 발생하는 탄소 배출량을 측정합니다.',
    getEvidence: (productName: string) => ({
      value: '탄소 배출량 2.3kg CO₂eq (기존 제품 대비 30% 감소)',
      comparison: '시장 평균: 3.3kg CO₂eq | 이 제품: 2.3kg CO₂eq (30% 감소)',
      source: 'ISO 14067:2018 탄소발자국 인증 기준',
      details: [
        '• 생산 단계: 1.2kg CO₂eq (재생 소재 사용으로 40% 감소)',
        '• 운송 단계: 0.3kg CO₂eq (지역 생산으로 50% 감소)',
        '• 사용 단계: 0.5kg CO₂eq (에너지 효율 향상으로 20% 감소)',
        '• 폐기 단계: 0.3kg CO₂eq (재활용 가능 설계로 35% 감소)',
        '• 연간 탄소 절감량: 약 1.0kg CO₂eq (10년 사용 기준)'
      ],
      certification: '탄소라벨 인증 (환경부)'
    })
  },
  { 
    id: 'metric3', 
    icon: <Recycle className="w-6 h-6" />, 
    label: '재활용률 및 수명주기',
    successText: '재활용률 85%', 
    failureText: '재활용 어려움',
    options: ['재활용 소재 85% 이상', '재활용 소재 90% 이상', '완전 재활용 가능', '수명 연장 설계'],
    description: '제품에 사용된 재활용 소재의 비율과 제품 수명주기 전반의 환경 영향을 평가합니다.',
    getEvidence: (productName: string) => ({
      value: '재활용 소재 85% 사용, 수명 10년 이상',
      comparison: '시장 평균: 재활용률 45%, 수명 5년 | 이 제품: 재활용률 85%, 수명 10년',
      source: 'ISO 14040/14044 LCA (생애주기 평가) 기준',
      details: [
        '• 재활용 플라스틱: 60% (PET, PP 재활용 소재)',
        '• 재활용 금속: 25% (알루미늄, 강철 재활용)',
        '• 재생 가능 소재: 10% (목재 FSC 인증)',
        '• 신소재: 5% (최소화)',
        '• 수명주기: 10년 이상 (내구성 테스트 완료)',
        '• 폐기 후 재활용 가능률: 95%'
      ],
      certification: '재활용 우수제품 인증 (환경부)'
    })
  },
  { 
    id: 'metric4', 
    icon: <Users className="w-6 h-6" />, 
    label: '공급망 ESG 평가 (S/G)',
    successText: 'ESG 우수 (S등급)', 
    failureText: 'ESG 보통 (G등급)',
    options: ['사회적 책임 (S) 우수', '지배구조 (G) 우수', '환경 (E) 우수', '종합 ESG 우수'],
    description: '공급망의 사회적 책임, 지배구조, 환경 경영을 종합적으로 평가합니다.',
    getEvidence: (productName: string) => ({
      value: 'ESG 종합 등급 S (우수)',
      comparison: '시장 평균: G등급 | 이 제품: S등급 (상위 15% 내)',
      source: '한국기업지배구조원 ESG 평가 (2024년)',
      details: [
        '• 환경(E) 점수: 92/100 (재생에너지 사용, 탄소중립 목표)',
        '• 사회(S) 점수: 88/100 (공정거래, 안전보건 우수)',
        '• 지배구조(G) 점수: 90/100 (투명한 거버넌스)',
        '• 종합 점수: 90/100 (S등급)',
        '• 공급망 ESG 관리: 1차 공급업체 100% ESG 평가 완료',
        '• 인권 보호: 국제노동기구(ILO) 기준 준수'
      ],
      certification: 'ESG 우수기업 인증 (한국기업지배구조원)'
    })
  },
];

export default function Jodal() {
  const [selectedProduct, setSelectedProduct] = useState('chair');
  const [productInput, setProductInput] = useState('사무용 의자');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [metricStates, setMetricStates] = useState<Record<string, { 
    status: 'loading' | 'success' | 'failure'; 
    text: string; 
    selectedOption?: string;
    evidence?: {
      value: string;
      comparison: string;
      source: string;
      details: string[];
      certification?: string;
    };
  }>>({});
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [openDialogs, setOpenDialogs] = useState<Record<string, boolean>>({});
  const [recommendedProduct, setRecommendedProduct] = useState<RecommendedProduct | null>(null);
  const [showProductDetail, setShowProductDetail] = useState(false);

  useEffect(() => {
    // 선택된 제품에 따라 입력값 업데이트
    const product = products.find(p => p.id === selectedProduct);
    if (product) {
      setProductInput(product.name);
    }
  }, [selectedProduct]);

  useEffect(() => {
    // 초기 상태 설정
    const initialStates: Record<string, { 
      status: 'loading' | 'success' | 'failure'; 
      text: string; 
      selectedOption?: string;
      evidence?: {
        value: string;
        comparison: string;
        source: string;
        details: string[];
        certification?: string;
      };
    }> = {};
    metrics.forEach(m => {
      initialStates[m.id] = { status: 'loading', text: '분석 중...' };
    });
    setMetricStates(initialStates);
  }, []);

  const resetState = () => {
    setIsAnalyzing(false);
    setShowResults(false);
    setShowRecommendation(false);
    setRecommendedProduct(null);
    setShowProductDetail(false);
    const initialStates: Record<string, { 
      status: 'loading' | 'success' | 'failure'; 
      text: string; 
      selectedOption?: string;
      evidence?: {
        value: string;
        comparison: string;
        source: string;
        details: string[];
        certification?: string;
      };
    }> = {};
    metrics.forEach(m => {
      initialStates[m.id] = { status: 'loading', text: '분석 중...' };
    });
    setMetricStates(initialStates);
  };

  const handleMetricOptionSelect = (metricId: string, option: string) => {
    setMetricStates(prev => ({
      ...prev,
      [metricId]: {
        ...prev[metricId],
        selectedOption: option,
        text: option
      }
    }));
    setOpenDialogs(prev => ({ ...prev, [metricId]: false }));
  };

  const startAnalysis = () => {
    if (!productInput.trim()) {
      alert('검색할 물품을 입력해주세요.');
      return;
    }

    resetState();
    setIsAnalyzing(true);
    setShowResults(true);

    // 메트릭 업데이트 시뮬레이션
    let delay = 500;
    metrics.forEach((m, index) => {
      setTimeout(() => {
        const evidence = m.getEvidence ? m.getEvidence(productInput) : undefined;
        setMetricStates((prev: Record<string, { 
          status: 'loading' | 'success' | 'failure'; 
          text: string;
          selectedOption?: string;
          evidence?: {
            value: string;
            comparison: string;
            source: string;
            details: string[];
            certification?: string;
          };
        }>) => ({
          ...prev,
          [m.id]: { 
            status: 'success', 
            text: m.successText,
            evidence: evidence
          }
        }));
      }, delay * (index + 1));
    });

    // 최종 추천 표시
    setTimeout(() => {
      // 제품별 추천 정보 생성
      const productRecommendations: Record<string, RecommendedProduct> = {
        '사무용 의자': {
          company: '그린오피스',
          model: 'ECO-CHAIR PRO 2024',
          price: 189000,
          rating: 4.8,
          specifications: [
            '재활용 플라스틱 85% 사용',
            '에르고노믹 설계',
            '10년 보증',
            '무게: 12kg',
            '최대 하중: 150kg'
          ],
          certifications: ['환경부 녹색제품 인증', '탄소라벨 인증', '에너지 효율 1등급'],
          supplier: '그린오피스 주식회사',
          deliveryTime: '7-10일'
        },
        '사무용 책상': {
          company: '에코데스크',
          model: 'SUSTAINABLE DESK SD-500',
          price: 320000,
          rating: 4.7,
          specifications: [
            'FSC 인증 목재 사용',
            '재활용 알루미늄 프레임',
            '높이 조절 가능',
            '크기: 1200x600mm',
            '15년 보증'
          ],
          certifications: ['환경부 녹색제품 인증', 'FSC 인증', '탄소중립 인증'],
          supplier: '에코데스크 코리아',
          deliveryTime: '10-14일'
        },
        '모니터': {
          company: '에코스크린',
          model: 'GREEN MONITOR GM-27',
          price: 450000,
          rating: 4.9,
          specifications: [
            '에너지 효율 1등급',
            '재활용 소재 80%',
            '27인치 4K 디스플레이',
            '3년 무상 A/S',
            '무상 리사이클링'
          ],
          certifications: ['에너지 효율 1등급', '환경부 인증', 'EPEAT 골드'],
          supplier: '에코스크린 테크놀로지',
          deliveryTime: '5-7일'
        },
        '프린터': {
          company: '그린프린트',
          model: 'ECO-PRINT EP-3000',
          price: 280000,
          rating: 4.6,
          specifications: [
            '재생 토너 사용',
            '양면 인쇄 기본',
            '에너지 절약 모드',
            '재활용 가능 설계',
            '5년 보증'
          ],
          certifications: ['에너지 효율 1등급', '환경부 인증'],
          supplier: '그린프린트 시스템',
          deliveryTime: '7-10일'
        }
      };

      const recommendation = productRecommendations[productInput] || {
        company: '친환경제품',
        model: `${productInput} PRO`,
        price: 200000,
        rating: 4.5,
        specifications: [
          '환경부 인증 제품',
          '재활용 소재 사용',
          '친환경 설계'
        ],
        certifications: ['환경부 녹색제품 인증'],
        supplier: '친환경 공급업체',
        deliveryTime: '7-14일'
      };

      setRecommendedProduct(recommendation);
      setShowRecommendation(true);
      setIsAnalyzing(false);
    }, delay * (metrics.length + 1));
  };

  return (
    <div className="min-h-screen p-4 sm:p-8 flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-4xl bg-white rounded-xl p-6 sm:p-10 shadow-[0_10px_30px_rgba(46,178,116,0.15),0_4px_6px_rgba(46,178,116,0.1)]">
        {/* Header */}
        <header className="text-center mb-10">
          <div className="flex justify-center items-center mb-3">
            <Leaf className="text-emerald-500 w-8 h-8 mr-2" />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
              AI 기반 친환경·ESG 조달 시스템
            </h1>
          </div>
          <p className="text-lg text-gray-500 font-medium mt-2">
            "조달이 달라지면, 지구도 달라집니다 🌍"
          </p>
        </header>

        {/* Product Search Section */}
        <section className="mb-10 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            1. 물품 선택 및 AI 분석 요청
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedProduct} onValueChange={setSelectedProduct} disabled={isAnalyzing}>
              <SelectTrigger className="flex-grow">
                <SelectValue placeholder="구매할 물품을 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} ({product.category})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              type="text"
              placeholder="또는 직접 입력하세요"
              value={productInput}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProductInput(e.target.value)}
              className="flex-grow"
              disabled={isAnalyzing}
            />
            <Button
              onClick={startAnalysis}
              disabled={isAnalyzing}
              className="bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3 px-6 shadow-md hover:shadow-lg transition duration-300"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  AI 분석 중입니다...
                </>
              ) : (
                <>
                  <Bot className="w-5 h-5 mr-2" />
                  AI 분석 시작
                </>
              )}
            </Button>
          </div>
        </section>

        {/* AI Analysis Results Section */}
        {showResults && (
          <section 
            className="transition-opacity duration-500"
            style={{ opacity: showResults ? 1 : 0 }}
          >
            <h2 className="text-xl font-semibold text-gray-700 mb-6 border-b pb-2 flex items-center">
              <BarChart3 className="w-6 h-6 mr-2 text-emerald-600" />
              2. AI 분석 결과 및 추천 제품
            </h2>

            {/* Analysis Metrics Area */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {metrics.map((metric) => {
                const state = metricStates[metric.id];
                const isSuccess = state?.status === 'success';
                const isLoading = state?.status === 'loading';

                return (
                  <Dialog 
                    key={metric.id}
                    open={openDialogs[metric.id] || false}
                    onOpenChange={(open) => setOpenDialogs(prev => ({ ...prev, [metric.id]: open }))}
                  >
                    <DialogTrigger asChild>
                      <div
                        className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer hover:shadow-md ${
                          isSuccess
                            ? 'bg-emerald-50 border-emerald-400'
                            : isLoading
                            ? 'bg-white border-gray-200'
                            : 'bg-white border-gray-200'
                        }`}
                      >
                        <div className="flex items-center">
                          <div
                            className={`w-6 h-6 mr-3 ${
                              isSuccess ? 'text-emerald-600' : 'text-gray-400'
                            }`}
                          >
                            {metric.icon}
                          </div>
                          <span className="text-gray-600 font-medium flex-grow">{metric.label}</span>
                          <span
                            className={`ml-2 font-bold ${
                              isSuccess ? 'text-emerald-600' : 'text-gray-500'
                            }`}
                          >
                            {state?.text || '분석 중...'}
                          </span>
                          <ChevronRight className="w-5 h-5 ml-2 text-gray-400" />
                        </div>
                        {state?.evidence && isSuccess && (
                          <div className="mt-3 pt-3 border-t border-emerald-200">
                            <div className="flex items-center gap-2 text-xs text-emerald-700">
                              <Info className="w-3 h-3" />
                              <span className="font-medium">근거 데이터 확인 가능</span>
                              <span className="text-emerald-500">•</span>
                              <span>{state.evidence.comparison.split('|')[0]}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          {metric.icon}
                          {metric.label}
                        </DialogTitle>
                        <DialogDescription>
                          {metric.description || '상세 정보를 확인하고 옵션을 선택하세요.'}
                        </DialogDescription>
                      </DialogHeader>
                      
                      {/* 근거 데이터 섹션 */}
                      {state?.evidence && (
                        <div className="space-y-4 mt-4">
                          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <div className="flex items-start gap-2 mb-3">
                              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                              <div className="flex-grow">
                                <p className="text-sm font-semibold text-blue-900 mb-1">분석 결과</p>
                                <p className="text-base font-bold text-blue-800">{state.evidence.value}</p>
                              </div>
                            </div>
                            <div className="mt-3 pt-3 border-t border-blue-200">
                              <p className="text-xs font-semibold text-blue-700 mb-1">시장 비교</p>
                              <p className="text-sm text-blue-600">{state.evidence.comparison}</p>
                            </div>
                            <div className="mt-3 pt-3 border-t border-blue-200">
                              <p className="text-xs font-semibold text-blue-700 mb-1">데이터 출처</p>
                              <p className="text-sm text-blue-600">{state.evidence.source}</p>
                            </div>
                            {state.evidence.certification && (
                              <div className="mt-3 pt-3 border-t border-blue-200">
                                <p className="text-xs font-semibold text-blue-700 mb-1">인증 정보</p>
                                <p className="text-sm text-blue-600">{state.evidence.certification}</p>
                              </div>
                            )}
                          </div>

                          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-sm font-semibold text-gray-800 mb-3">상세 근거</p>
                            <ul className="space-y-2">
                              {state.evidence.details.map((detail, idx) => (
                                <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                                  <span className="text-emerald-600 mt-1">•</span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* 옵션 선택 섹션 */}
                      <div className="space-y-3 mt-4 pt-4 border-t">
                        <p className="text-sm font-semibold text-gray-700 mb-2">선택 가능한 옵션:</p>
                        {metric.options && metric.options.length > 0 ? (
                          <div className="space-y-2">
                            {metric.options.map((option, index) => (
                              <Button
                                key={index}
                                variant={state?.selectedOption === option ? "default" : "outline"}
                                className={`w-full justify-start ${
                                  state?.selectedOption === option
                                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                                    : ''
                                }`}
                                onClick={() => handleMetricOptionSelect(metric.id, option)}
                              >
                                {state?.selectedOption === option && (
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                )}
                                {option}
                              </Button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">선택 가능한 옵션이 없습니다.</p>
                        )}
                        {state?.selectedOption && (
                          <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                            <p className="text-sm font-semibold text-emerald-800 mb-1">선택된 옵션:</p>
                            <p className="text-sm text-emerald-700">{state.selectedOption}</p>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                );
              })}
            </div>

            {/* Recommended Product Card */}
            {showRecommendation && recommendedProduct && (
              <>
                <Card className="p-6 bg-emerald-50 border-2 border-emerald-400 transition-all duration-500">
                  <CardContent className="flex flex-col md:flex-row items-center p-0">
                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mr-4 shrink-0 mb-4 md:mb-0 animate-pulse">
                      <Lightbulb className="w-8 h-8 text-white" />
                    </div>

                    <div className="flex-grow text-center md:text-left">
                      <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-1">
                        AI 최종 추천 (친환경/ESG 우수)
                      </p>
                      <h3 className="text-2xl font-bold text-emerald-800">
                        {recommendedProduct.company} {recommendedProduct.model}
                      </h3>
                      <p className="text-base text-emerald-700 mt-1">
                        탄소 배출량 30%↓, 재활용 소재 85% 이상 적용 모델로 선정되었습니다.
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-emerald-600">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-emerald-600 text-emerald-600" />
                          <span className="font-semibold">{recommendedProduct.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold">{recommendedProduct.price.toLocaleString()}원</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => setShowProductDetail(true)}
                      className="mt-4 md:mt-0 ml-0 md:ml-6 bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-2 px-4 shadow-md hover:shadow-xl transition duration-300 shrink-0"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      바로 발주하기
                    </Button>
                  </CardContent>
                </Card>

                {/* Product Detail Dialog */}
                <Dialog open={showProductDetail} onOpenChange={setShowProductDetail}>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2 text-2xl">
                        <Package className="w-6 h-6 text-emerald-600" />
                        추천 제품 상세 정보
                      </DialogTitle>
                      <DialogDescription>
                        AI가 분석한 최적의 친환경 제품입니다.
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6 mt-4">
                      {/* 제품 기본 정보 */}
                      <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                        <h3 className="text-lg font-bold text-emerald-800 mb-3 flex items-center gap-2">
                          <Building2 className="w-5 h-5" />
                          제품 정보
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">제조사:</span>
                            <span className="text-gray-800 font-semibold">{recommendedProduct.company}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">모델명:</span>
                            <span className="text-gray-800 font-semibold">{recommendedProduct.model}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">가격:</span>
                            <span className="text-emerald-700 font-bold text-lg">{recommendedProduct.price.toLocaleString()}원</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">평점:</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-gray-800 font-semibold">{recommendedProduct.rating} / 5.0</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 공급업체 정보 */}
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h3 className="text-lg font-bold text-blue-800 mb-3 flex items-center gap-2">
                          <Building2 className="w-5 h-5" />
                          공급업체 정보
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">공급업체:</span>
                            <span className="text-gray-800 font-semibold">{recommendedProduct.supplier}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 font-medium">배송 소요시간:</span>
                            <span className="text-gray-800 font-semibold">{recommendedProduct.deliveryTime}</span>
                          </div>
                        </div>
                      </div>

                      {/* 제품 사양 */}
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-3">제품 사양</h3>
                        <ul className="space-y-2">
                          {recommendedProduct.specifications.map((spec, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 인증 정보 */}
                      <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <h3 className="text-lg font-bold text-yellow-800 mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          인증 및 인정
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {recommendedProduct.certifications.map((cert, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold border border-yellow-300"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* 발주 버튼 */}
                      <div className="flex gap-3 pt-4">
                        <Button
                          onClick={() => {
                            alert(`발주가 접수되었습니다.\n\n제품: ${recommendedProduct.company} ${recommendedProduct.model}\n가격: ${recommendedProduct.price.toLocaleString()}원\n공급업체: ${recommendedProduct.supplier}`);
                            setShowProductDetail(false);
                          }}
                          className="flex-1 bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3"
                        >
                          <ShoppingCart className="w-5 h-5 mr-2" />
                          발주 확정하기
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setShowProductDetail(false)}
                          className="px-6"
                        >
                          닫기
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </>
            )}

            {!showRecommendation && (
              <Card className="p-6 bg-gray-100 border border-gray-300">
                <CardContent className="flex flex-col md:flex-row items-center p-0">
                  <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center mr-4 shrink-0 mb-4 md:mb-0">
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <h3 className="text-2xl font-bold text-gray-600">AI 분석을 시작해주세요</h3>
                    <p className="text-base text-gray-500 mt-1">
                      결과에 따라 친환경 추천 제품이 나타납니다.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </section>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-400">2050 탄소중립, 조달에서 시작됩니다.</p>
        </footer>
      </div>
    </div>
  );
}
