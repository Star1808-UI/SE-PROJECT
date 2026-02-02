<Table hoverRow className="bg-light rounded shadow-lg">
  <TableHead className="bg-danger text-white">
    <TableRow>
      <TableCell>Seller Business Name</TableCell>
      <TableCell>Owner Name</TableCell>
      <TableCell>Contact</TableCell>
      <TableCell>Business ID</TableCell>
    </TableRow>
  </TableHead>
  <TableBody>
    {businessRelations.length > 0 ? (
      businessRelations.map((relation) => {
        // If the user is the customer (business_uid_1 is the user), show business_uid_2 as the seller
        const sellerBusiness =
          relation.business_uid_1 === userBusinessData.business_uid
            ? relation.business_info_2
            : null;

        return sellerBusiness ? (
          <TableRowtr key={relation.relation_id}>
            <TableCell>{sellerBusiness.business_name || "N/A"}</TableCell>
            <TableCell>{sellerBusiness.owner_name || "N/A"}</TableCell>
            <TableCell>{sellerBusiness.contact || "N/A"}</TableCell>
            <TableCell>{sellerBusiness.business_id || "N/A"}</TableCell>
          </TableRowtr>
        ) : null;
      })
    ) : (
      <tTableRowr>
        <TableCell colSpan="4" className="text-center">
          No seller relations found.
        </TableCell>
      </tTableRowr>
    )}
  </TableBody>
</Table>;
