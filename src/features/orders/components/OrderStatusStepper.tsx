import React, { useMemo } from 'react';
import { ProgressStepper, StepperStep } from '../../../design-system/ProgressStepper';
import { Order, ORDER_STATUS_SEQUENCE } from '../../../types/domain';
import { STATUS_ICON, STATUS_LABEL } from '../statusMachine';
import { formatClockTime } from '../../../utils/formatting';

const STEP_DESCRIPTIONS: Record<(typeof ORDER_STATUS_SEQUENCE)[number], string> = {
  placed: 'The restaurant has received your order.',
  preparing: 'Your food is being freshly prepared.',
  out_for_delivery: 'Your rider has picked up your order.',
  delivered: 'Order delivered — enjoy your meal!',
};

interface OrderStatusStepperProps {
  order: Order;
}

export function OrderStatusStepper({ order }: OrderStatusStepperProps) {
  const currentIndex = order.status === 'cancelled' ? 0 : ORDER_STATUS_SEQUENCE.indexOf(order.status as any);

  const steps: StepperStep[] = useMemo(
    () =>
      ORDER_STATUS_SEQUENCE.map((status) => {
        const event = order.statusHistory.find((e) => e.status === status);
        return {
          key: status,
          label: STATUS_LABEL[status],
          description: STEP_DESCRIPTIONS[status],
          icon: STATUS_ICON[status] as any,
          timestamp: event ? formatClockTime(event.timestamp) : undefined,
        };
      }),
    [order.statusHistory]
  );

  return <ProgressStepper steps={steps} currentIndex={currentIndex} isError={order.status === 'cancelled'} />;
}
