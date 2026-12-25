import type { DeliveryCity, OrderDelivery } from "../types";
import { formatPrice } from "./format";

export type DeliveryDraft = {
  regionId: string;
  cityId: string;
  deliveryType: OrderDelivery["type"] | "";
  address: string;
};
export const emptyDelivery: DeliveryDraft = {
  regionId: "",
  cityId: "",
  deliveryType: "",
  address: "",
};

type Sent = Pick<OrderDelivery, "type" | "provider">;

/** The driver names the price and is paid by the customer. */
export const byDriver = (delivery?: Sent | null) =>
  delivery?.type === "yandex" ||
  delivery?.type === "taxi_delivery" ||
  (delivery?.type === "express" && delivery.provider === "taxi");

export function deliveryLabel(delivery: Sent) {
  if (delivery.type === "express" && delivery.provider === "taxi")
    return "Viloyatlararo ekspress";
  return {
    normal: "Pochta: shahar markazi",
    to_home: "Pochta: uyga",
    private_dp: "Kuryer",
    express: "Kuryer, shu kunning o‘zida",
    yandex: "Yandex Delivery",
    taxi_delivery: "Taksi",
  }[delivery.type];
}

export const offerPrice = (price: number | null) =>
  price === null ? "haydovchi aytadi" : formatPrice(price);

export const deliveryPrice = (delivery?: OrderDelivery | null) =>
  offerPrice(byDriver(delivery) ? null : (delivery?.price ?? 0));

/** The ways of the backend for this city; nothing is worked out here. */
export const deliveryChoices = (city?: DeliveryCity | null) =>
  city?.offers ?? [];

export function deliveryComplete(value: DeliveryDraft) {
  return Boolean(
    value.regionId &&
    value.cityId &&
    value.deliveryType &&
    (value.deliveryType === "normal" || value.address.trim()),
  );
}
