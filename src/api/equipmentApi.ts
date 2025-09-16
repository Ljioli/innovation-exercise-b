import request from './request';
import type { Equipment, VenueDistribution } from '@/types/equipment'; 

// 获取器材列表
export function getEquipments () {
  return request({
    url: "/equipment/list",
    method: "get",
  })
};

// 获取单个器材详情
export function getEquipmentById (id: number) {
  return request({
    url: "/equipment/" + id,
    method: "get",
  })
};

// 新增器材
export function addEquipment (data: Omit<Equipment, 'id' | 'venueDistributions'>) {
  return request({
    url: "/equipment",
    method: "post",
    data: data,
  })
};

// 编辑器材
export function updateEquipment (id: number, data: Partial<Equipment>) {
  return request({
    url: "/equipment/" + id,
    method: "put",
    data: data,
  })
};

// 删除器材
export function deleteEquipment (id: number) {
  return request({
    url: "/equipment/" + id,
    method: "delete",
  })  
};

// 调整场馆器材数量
export function updateVenueEquipment (
  equipment_id: number,
  distribution: VenueDistribution
) {
  return request({
    url: "/equipment/" + equipment_id + "/venue",
    method: "patch",
    data: distribution,
  })
};
