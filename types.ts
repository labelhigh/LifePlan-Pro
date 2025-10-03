import React from 'react';

export enum Page {
  Dashboard = 'dashboard',
  MyWishes = 'myWishes',
  MedicalDecisions = 'medicalDecisions',
  DigitalVault = 'digitalVault',
  FamilyNetwork = 'familyNetwork',
  LifeStory = 'lifeStory',
  Financials = 'financials',
  MyFarewell = 'myFarewell',
  DigitalLegacy = 'digitalLegacy',
  // New Interactive Legacy Pages
  AIAvatar = 'aiAvatar',
  ARMemoryLane = 'arMemoryLane',
  SmartWill = 'smartWill',
  // New Continuous Connection Pages
  FutureMessages = 'futureMessages',
  WisdomBank = 'wisdomBank',
  // New Ecosystem Pages
  ServicesMarketplace = 'servicesMarketplace',
  LegacyGifts = 'legacyGifts',
}

export interface NavItem {
  id: Page;
  label: string;
  icon: React.ElementType;
}

export interface SidebarCategory {
  title: string;
  items: NavItem[];
}

export interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
  description?: string;
  dueDate?: string;
}

export enum VaultCategory {
  Finance = 'finance',
  Social = 'social',
  Documents = 'documents',
  Personal = 'personal'
}

export interface VaultItem {
  id: number;
  category: VaultCategory;
  name: string;
  icon: React.ElementType;
  fileName?: string;
  fileSize?: number;
}

export interface FamilyMember {
  id: number;
  name: string;
  relationship: string;
  role?: string;
  avatarUrl: string;
}

export interface LifeStoryEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export enum FinancialAssetType {
  BankAccount = '銀行帳戶',
  Investment = '投資',
  Insurance = '保險',
  RealEstate = '房地產'
}

export interface FinancialAsset {
  id: number;
  type: FinancialAssetType;
  name: string;
  institution: string;
  beneficiary: string;
}

export interface FarewellPlan {
  ceremonyPreference: '土葬' | '火化' | '海葬' | '未決定';
  music: string[];
  speakers: string[];
  obituaryDraft: string;
}

export interface DigitalLegacyItem {
  id: number;
  platform: string;
  instructions: string;
  designatedContact: string;
  icon: React.ElementType;
}

// Interfaces for new features
export interface AIAvatarTrainingItem {
  id: number;
  type: 'text' | 'voice';
  title: string;
  status: 'completed' | 'pending';
  dateAdded: string;
}

export interface ARMemoryPoint {
  id: number;
  name: string;
  location: string;
  imageUrl: string;
}

export interface SmartWillRule {
  id: number;
  condition: string;
  action: string;
}

export type FutureMessageTrigger = { type: 'date'; value: string } | { type: 'event'; value: string };
export interface FutureMessage {
  id: number;
  recipient: string;
  trigger: FutureMessageTrigger;
  messagePreview: string;
}

export enum WisdomCategory {
  Career = '事業',
  Love = '愛情',
  Finance = '理財',
  Family = '親子',
  Adversity = '逆境',
}

export interface WisdomEntry {
  id: number;
  category: WisdomCategory;
  question: string;
  answer: string;
}

export interface ServiceProvider {
  id: number;
  name: string;
  service: '律師' | '會計師' | '遺產整理師' | '悲傷輔導師';
  description: string;
  imageUrl: string;
}

export interface LegacyGift {
    id: number;
    recipient: string;
    occasion: string;
    deliveryDate: string;
    item: string;
    status: '已規劃' | '已支付';
}

export interface Beneficiary {
  id: number;
  name: string;
  allocation: string;
}

export interface Asset {
  id: number;
  name: string;
  value: string;
}

export interface WillData {
  beneficiaries: Beneficiary[];
  assets: Asset[];
  executor: string;
  guardian: string;
}