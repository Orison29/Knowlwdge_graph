import { useState, useEffect } from "react";
import { fetchAuthSession, getCurrentUser } from "@aws-amplify/auth";

// AWS SDK for Timestream
import {
  TimestreamWriteClient,
  ListDatabasesCommand,
  ListTablesCommand,
} from "@aws-sdk/client-timestream-write";
import {
  TimestreamQueryClient,
  QueryCommand,
} from "@aws-sdk/client-timestream-query";

export default function useFetchTimestreamData(selectedDatabase, selectedTable) {
  const [userData, setUserData] = useState(null);

  // 1) Databases
  const [databases, setDatabases] = useState([]);
  const [loadingDatabases, setLoadingDatabases] = useState(false);

  // 2) Tables
  const [tables, setTables] = useState([]);
  const [loadingTables, setLoadingTables] = useState(false);

  // 3) Distinct measure names
  const [measureNames, setMeasureNames] = useState([]);
  const [loadingMeasures, setLoadingMeasures] = useState(false);

  // Error handling
  const [error, setError] = useState(null);

  // --------------------------------------------------
  // On component mount, fetch the user + all databases
  // --------------------------------------------------
  useEffect(() => {
    const fetchData = async () => {
      setLoadingDatabases(true);
      setError(null);

      try {
        // OPTIONAL: Get current user
        const currentUser = await getCurrentUser();
        setUserData({
          username: currentUser?.signInDetails?.loginId ?? "Guest User",
          userId: currentUser?.attributes?.sub ?? "Unknown",
        });

        // 1) Fetch Amplify session/credentials
        const session = await fetchAuthSession();
        const credentials = session.credentials;

        // 2) Instantiate Timestream Write client
        const tsWrite = new TimestreamWriteClient({
          region: "us-east-1", // <--- Adjust to your region
          credentials: {
            accessKeyId: credentials.accessKeyId,
            secretAccessKey: credentials.secretAccessKey,
            sessionToken: credentials.sessionToken,
          },
        });

        // 3) Fetch Databases
        //    Use TimestreamWrite's listDatabases API
        const dbResponse = await tsWrite.send(new ListDatabasesCommand({}));
        // Timestream returns: { Databases: [{ DatabaseName: 'myDB' }, ...] }
        const dbs = dbResponse.Databases?.map((db) => db.DatabaseName) || [];
        setDatabases(dbs);
      } catch (err) {
        console.error("Error fetching Timestream databases: ", err);
        setError(err.message || "Error fetching databases");
      } finally {
        setLoadingDatabases(false);
      }
    };

    fetchData();
  }, []);

  // ---------------------------------------------------------------------
  // Whenever selectedDatabase changes, fetch the tables for that database
  // ---------------------------------------------------------------------
  useEffect(() => {
    if (!selectedDatabase) {
      setTables([]);
      return;
    }

    const fetchTables = async () => {
      setLoadingTables(true);
      setError(null);

      try {
        const session = await fetchAuthSession();
        const credentials = session.credentials;

        const tsWrite = new TimestreamWriteClient({
          region: "us-east-1", // <--- Adjust to your region
          credentials: {
            accessKeyId: credentials.accessKeyId,
            secretAccessKey: credentials.secretAccessKey,
            sessionToken: credentials.sessionToken,
          },
        });

        // Use TimestreamWrite's listTables API
        const tableResponse = await tsWrite.send(
          new ListTablesCommand({
            DatabaseName: selectedDatabase,
          })
        );

        // Timestream returns: { Tables: [{ TableName: 'myTable' }, ...] }
        const tbls = tableResponse.Tables?.map((t) => t.TableName) || [];
        setTables(tbls);
      } catch (err) {
        console.error("Error fetching Timestream tables: ", err);
        setError(err.message || "Error fetching tables");
      } finally {
        setLoadingTables(false);
      }
    };

    fetchTables();
  }, [selectedDatabase]);

  // --------------------------------------------------------------------
  // Whenever selectedTable changes, fetch distinct measure values (names)
  // --------------------------------------------------------------------
  useEffect(() => {
    if (!selectedDatabase || !selectedTable) {
      setMeasureNames([]);
      return;
    }

    const fetchMeasures = async () => {
      setLoadingMeasures(true);
      setError(null);

      try {
        const session = await fetchAuthSession();
        const credentials = session.credentials;

        const tsQuery = new TimestreamQueryClient({
          region: "us-east-1", // <--- Adjust to your region
          credentials: {
            accessKeyId: credentials.accessKeyId,
            secretAccessKey: credentials.secretAccessKey,
            sessionToken: credentials.sessionToken,
          },
        });

        // Example Timestream query to get distinct measure names
        // within the selected database and table
        const queryString = `
          SELECT DISTINCT measure_name 
          FROM "${selectedDatabase}"."${selectedTable}" 
          LIMIT 100
        `;

        const queryResponse = await tsQuery.send(
          new QueryCommand({ QueryString: queryString })
        );

        // Rows come in an array. Each row has Data array with scalar values.
        // We'll assume each row’s first column is the measure_name
        const measureNamesExtracted = (queryResponse.Rows || []).map((row) => {
          // row.Data = [{ ScalarValue: 'myMeasureName' }]
          return row.Data && row.Data.length > 0
            ? row.Data[0].ScalarValue
            : "UnknownMeasure";
        });

        setMeasureNames(measureNamesExtracted);
      } catch (err) {
        console.error("Error fetching distinct measure values: ", err);
        setError(err.message || "Error fetching measure values");
      } finally {
        setLoadingMeasures(false);
      }
    };

    fetchMeasures();
  }, [selectedDatabase, selectedTable]);

  return {
    // User info
    userData,

    // Timestream data
    databases,
    tables,
    measureNames,

    // Loading states
    loadingDatabases,
    loadingTables,
    loadingMeasures,

    // Error
    error,
  };
}
