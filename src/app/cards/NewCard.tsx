import React from "react";
import {
  Flex,
  Text,
  Heading,
  Divider,
  Button,
  Tag,
  Link,
  Box,
  LoadingSpinner
} from "@hubspot/ui-extensions";
import { hubspot } from "@hubspot/ui-extensions";

hubspot.extend<'crm.record.tab'>(({ context }) => <Extension context={context} />);

const Extension = ({ context }: any) => {
  console.log({ context });

  // Mock refund data - replace with actual data fetching
  const refundData = {
    policyNo: "POL-2024-001234",
    policyStatus: "Active",
    totalPremium: 1250.00,
    appliedAmount: 800.00,
    refundAmount: 450.00,
    policyUrl: "#"
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleApprove = () => {
    console.log("Approve refund");
    // Add approve logic here
  };

  const handleDeny = () => {
    console.log("Deny refund");
    // Add deny logic here
  };

  return (
    <Flex direction="column" gap="medium">
      {/* Header */}
      <Heading>Available Refund</Heading>

      {/* Description */}
      <Text>
        A refund was found for this ticket. Please review the information below and approve / deny this refund.
      </Text>

      <Divider />

      {/* Refund Details Section */}
      <Flex direction="column" gap="small">
        <Text format={{ fontWeight: "bold" }}>Refund Details</Text>

        {/* Policy Number */}
        <Flex direction="row" justify="between" align="center">
          <Text format={{ fontWeight: "bold" }}>Policy Number:</Text>
          <Link href={refundData.policyUrl}>
            {refundData.policyNo}
          </Link>
        </Flex>

        {/* Policy Status */}
        <Flex direction="row" justify="between" align="center">
          <Text format={{ fontWeight: "bold" }}>Policy Status:</Text>
          <Tag variant="success">{refundData.policyStatus}</Tag>
        </Flex>

        {/* Policy Premium */}
        <Flex direction="row" justify="between" align="center">
          <Text format={{ fontWeight: "bold" }}>Policy Premium:</Text>
          <Text>{formatCurrency(refundData.totalPremium)}</Text>
        </Flex>

        <Divider distance="small" />

        {/* Applied Amount */}
        <Flex direction="row" justify="between" align="center">
          <Text format={{ fontWeight: "bold" }}>Applied Amount:</Text>
          <Text>{formatCurrency(refundData.appliedAmount)}</Text>
        </Flex>

        {/* Refund Amount */}
        <Flex direction="row" justify="between" align="center">
          <Text format={{ fontWeight: "bold" }}>Refund Amount:</Text>
          <Text format={{ fontWeight: "bold" }}>
            {formatCurrency(refundData.refundAmount)}
          </Text>
        </Flex>
      </Flex>

      <Divider />

      {/* Action Buttons */}
      <Flex direction="row" justify="end" gap="small">
        <Button onClick={handleDeny} variant="secondary">
          Deny
        </Button>
        <Button onClick={handleApprove}>
          Approve
        </Button>
      </Flex>
    </Flex>
  );
};
