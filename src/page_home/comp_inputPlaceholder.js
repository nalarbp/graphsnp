import {
  CheckCircleFilled,
  DeleteOutlined,
  InboxOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import { Button, Col, Row, Tooltip, Upload } from "antd";
import React from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { categoricalMapToStore } from "../action/categoricalMapActions";
import {
  chart_changeAllDistData,
  chart_changeAllDistStats,
  chart_changeGroupDistIntraInter,
  chart_changeGroupDistStats,
  chart_changeGroupPieData,
} from "../action/chartDataActions";
import { colorLUTtoStore } from "../action/colorActions";
import {
  graphClusterToStore,
  graphObjectToStore,
  hmmMatrixToStore,
} from "../action/graphMatrixActions";
import {
  isinputLoadingToStore,
  metadataToStore,
  sequenceToStore,
} from "../action/inputActions";
import {
  resetDistanceInputRelatedStates,
  resetMetadataInputRelatedStates,
} from "../utils/reset_states";
import { notifyError } from "../utils/notify";
import {
  ALIGNMENT_EXTENSIONS,
  getFileExtension,
  getMetadataInput,
  graphSNP_desc,
  loadMatrixCSV,
  MATRIX_EXTENSIONS,
  METADATA_EXTENSIONS,
  snpsLoader,
} from "./util_home";

const { Dragger } = Upload;

const ALIGNMENT_MATRIX_ACCEPT = [
  ...ALIGNMENT_EXTENSIONS,
  ...MATRIX_EXTENSIONS,
].join(", ");
const METADATA_ACCEPT = METADATA_EXTENSIONS.join(", ");

const InputPlaceholder = (props) => {
  // Alignment (fasta) or distance matrix (csv) -> its own drop box
  const snpsBeforeUploadHandler = (file) => {
    const ext = getFileExtension(file.name);
    if (ALIGNMENT_EXTENSIONS.indexOf(ext) !== -1) {
      const reader = new FileReader();
      reader.readAsText(file);
      props.isinputLoadingToStore(true);
      reader.onloadend = function (evt) {
        snpsLoader(
          evt.target.result,
          props.sequenceToStore,
          props.hmmMatrixToStore,
          props.isinputLoadingToStore
        );
      };
    } else if (MATRIX_EXTENSIONS.indexOf(ext) !== -1) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      props.isinputLoadingToStore(true);
      reader.onloadend = function (evt) {
        loadMatrixCSV(
          evt.target.result,
          props.hmmMatrixToStore,
          props.isinputLoadingToStore
        );
      };
    } else {
      notifyError(
        `Unsupported file type "${ext || file.name}". Accepted: ${ALIGNMENT_MATRIX_ACCEPT}`
      );
    }
    return false; //to avoid upload action (we parse and load it to store instead)
  };

  // Metadata table (csv) -> its own drop box
  const metadataBeforeUploadHandler = (file) => {
    const ext = getFileExtension(file.name);
    if (METADATA_EXTENSIONS.indexOf(ext) !== -1) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      props.isinputLoadingToStore(true);
      reader.onloadend = function (evt) {
        getMetadataInput(
          evt.target.result,
          props.metadataToStore,
          props.colorLUTtoStore,
          props.categoricalMapToStore,
          props.isinputLoadingToStore
        );
      };
    } else {
      notifyError(
        `Unsupported file type "${ext || file.name}". Metadata must be a CSV file (${METADATA_ACCEPT}).`
      );
    }
    return false;
  };

  const removeMetadataHandler = (e) => {
    e.stopPropagation();
    props.metadataToStore(null);
    props.categoricalMapToStore(null);
    props.colorLUTtoStore(null);
    props.chart_changeAllDistData(null);
    props.chart_changeAllDistStats(null);
    props.chart_changeGroupPieData(null);
    props.chart_changeGroupDistStats(null);
    props.chart_changeGroupDistIntraInter(null);
    resetMetadataInputRelatedStates();
  };

  const removeSNPHandler = (e) => {
    e.stopPropagation();
    props.sequenceToStore(null);
    props.hmmMatrixToStore(null);
    props.graphObjectToStore(null);
    props.graphClusterToStore(null);
    props.chart_changeAllDistData(null);
    props.chart_changeAllDistStats(null);
    props.chart_changeGroupPieData(null);
    props.chart_changeGroupDistStats(null);
    props.chart_changeGroupDistIntraInter(null);
    resetDistanceInputRelatedStates();
  };

  const snpsLoaded = Boolean(props.sequence || props.hammMatrix);
  const metadataLoaded = Boolean(props.metadata);

  const renderDropBox = ({
    id,
    title,
    hint,
    help,
    accept,
    loaded,
    beforeUpload,
    onRemove,
    removeTitle,
  }) => (
    <Dragger
      id={id}
      className={"home-input-box" + (loaded ? " home-input-box-loaded" : "")}
      disabled={loaded}
      accept={accept}
      showUploadList={false}
      name={id}
      multiple={false}
      maxCount={1}
      action="dummy-post"
      beforeUpload={beforeUpload}>
      <p className="home-input-box-icon">
        {loaded ? <CheckCircleFilled /> : <InboxOutlined />}
      </p>
      <p className="home-input-box-title">
        {title}
        <span onClick={(e) => e.stopPropagation()}>
          <Tooltip title={help} placement="bottom">
            <QuestionCircleOutlined className="home-input-box-help" />
          </Tooltip>
        </span>
      </p>
      <p className="home-input-box-hint">
        {loaded ? "Loaded" : hint}
        {loaded && (
          <Button
            title={removeTitle}
            type={"ghost"}
            className="home-input-remove-button"
            shape={"circle"}
            size={"small"}
            onClick={onRemove}>
            <DeleteOutlined />
          </Button>
        )}
      </p>
    </Dragger>
  );

  return (
    <React.Fragment>
      <div id="home-input-area">
        <Row id="home-input-dragger" justify="space-around" align="middle">
          <Col xs={24}>
            <Row align="center">
              <Col xs={24} md={16} xl={12} xxl={8}>
                <p id="home-input-dragger-text-title">GraphSNP</p>
                <p id="home-input-dragger-text-subtitle">{graphSNP_desc}</p>
                <p id="home-input-dragger-text">
                  [Load an alignment or distance matrix, add a metadata table
                  to group and colour samples, then click either Distances or
                  Graph to start visualising]
                </p>
              </Col>
            </Row>
          </Col>

          <Col xs={24}>
            <Row
              id={"home-input-dragger-buttons"}
              align={"top"}
              justify={"center"}
              style={{ columnGap: 24, rowGap: 16 }}>
              <Col xs={22} sm={11} md={9} xl={7} xxl={5}>
                {renderDropBox({
                  id: "home-input-box-snps",
                  title: "Alignment / matrix",
                  hint: "Drop a FASTA alignment or a CSV distance matrix, or click to browse",
                  help: "The alignment file must contain a minimum of two fasta-formatted nucleotide sequences of equal length (accepted file extensions: .fa, .fasta, .fna, .mfa, .aln, .msa). A distance matrix input is a symmetric distance matrix table written in comma separated values (CSV) format (accepted file extension: .csv).",
                  accept: ALIGNMENT_MATRIX_ACCEPT,
                  loaded: snpsLoaded,
                  beforeUpload: snpsBeforeUploadHandler,
                  onRemove: removeSNPHandler,
                  removeTitle: "Remove loaded alignment/matrix",
                })}
              </Col>
              <Col xs={22} sm={11} md={9} xl={7} xxl={5}>
                {renderDropBox({
                  id: "home-input-box-metadata",
                  title: "Metadata",
                  hint: "Drop a CSV metadata table, or click to browse",
                  help: "A metadata table written in CSV format (accepted file extension: .csv) with mandatory column sample_id, containing ids match to alignment/matrix file. An additional column listing sample\u2019s collection time (scaled in days, header: collection_day) is required for transmission analysis.",
                  accept: METADATA_ACCEPT,
                  loaded: metadataLoaded,
                  beforeUpload: metadataBeforeUploadHandler,
                  onRemove: removeMetadataHandler,
                  removeTitle: "Remove loaded metadata",
                })}
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </React.Fragment>
  );
};

function mapStateToProps(state) {
  return {
    metadata: state.metadata,
    sequence: state.sequence,
    hammMatrix: state.hammMatrix,
  };
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators(
    {
      sequenceToStore,
      hmmMatrixToStore,
      graphObjectToStore,
      graphClusterToStore,
      metadataToStore,
      colorLUTtoStore,
      isinputLoadingToStore,
      categoricalMapToStore,
      chart_changeAllDistData,
      chart_changeAllDistStats,
      chart_changeGroupPieData,
      chart_changeGroupDistStats,
      chart_changeGroupDistIntraInter,
    },
    dispatch
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(InputPlaceholder);

/*
<Particles
          params={particleParams}
          height={getParticleHeight}
          width={getParticleWidth}
          style={{ position: "absolute" }}
        />
 */
